import { runTransaction } from "firebase/firestore";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { OrdersService, StockError } from "@/services/orders.service";

vi.mock("@/config/firebase", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
    collection: vi.fn(),
    doc: vi.fn((_db, name: string, id: string) => `${name}/${id}`),
    runTransaction: vi.fn(),
    serverTimestamp: () => "ahora",
}));

const item = { productId: "p1", quantity: 2, addedAt: 1 };
const product = { name: "Pelota", price: 500, stock: 3, imageUrl: "img" };

const transaction = { get: vi.fn(), set: vi.fn(), update: vi.fn() };
let documents: Record<string, object | undefined>;

beforeEach(() => {
    vi.clearAllMocks();
    documents = { "products/p1": product };
    transaction.get.mockImplementation(async (path: string) => ({
        exists: () => path in documents,
        data: () => documents[path],
    }));
    vi.mocked(runTransaction).mockImplementation((_db, run) => run(transaction as never));
});

const create = () => OrdersService.createOrder("o1", "u1", [item]);

describe("OrdersService.createOrder", () => {
    it("AC-28, 50, 51: descuenta stock y guarda precios leídos de la base", async () => {
        await create();

        expect(transaction.update).toHaveBeenCalledWith("products/p1", { stock: 1 });
        expect(transaction.set).toHaveBeenCalledWith("orders/o1", {
            userId: "u1",
            items: [{ productId: "p1", name: "Pelota", priceAtPurchase: 500, imageUrl: "img", quantity: 2 }],
            total: 1000,
            status: "pending",
            createdAt: "ahora",
            updatedAt: "ahora",
        });
    });

    it("AC-50: sin stock no escribe nada y dice qué producto falta", async () => {
        documents["products/p1"] = { ...product, stock: 1 };

        await expect(create()).rejects.toThrow(new StockError("Pelota"));
        expect(transaction.set).not.toHaveBeenCalled();
        expect(transaction.update).not.toHaveBeenCalled();
    });

    it("AC-30: si la orden ya existe no vuelve a descontar", async () => {
        documents["orders/o1"] = {};
        await create();

        expect(transaction.set).not.toHaveBeenCalled();
        expect(transaction.update).not.toHaveBeenCalled();
    });
});

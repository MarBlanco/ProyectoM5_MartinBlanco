import { runTransaction } from "firebase/firestore";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createOrderFromCart, orderConverter, StockError } from "@/services/orders.service";

vi.mock("@/config/firebase", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
    collection: vi.fn(),
    doc: vi.fn((_db, name: string, id: string) => ({
        path: `${name}/${id}`,
        withConverter() {
            return { path: this.path };
        },
    })),
    runTransaction: vi.fn(),
    serverTimestamp: () => "ahora",
}));

const item = { productId: "p1", name: "viejo", price: 1, imageUrl: "img", categoryId: "deportes", quantity: 2 };
const product = { name: "Pelota", price: 500, stock: 3 };

const transaction = { get: vi.fn(), set: vi.fn(), update: vi.fn() };
let documents: Record<string, object | undefined>;

beforeEach(() => {
    vi.clearAllMocks();
    documents = { "products/p1": product };
    transaction.get.mockImplementation(async ({ path }: { path: string }) => ({
        exists: () => path in documents,
        data: () => documents[path],
    }));
    vi.mocked(runTransaction).mockImplementation((_db, run) => run(transaction as never));
});

const create = () => createOrderFromCart({ userId: "u1", items: [item], total: 2 }, "o1");

describe("createOrderFromCart", () => {
    it("AC-28, 50, 51: descuenta stock y guarda precios leídos de la base", async () => {
        await create();

        expect(transaction.update.mock.lastCall?.[1]).toEqual({ stock: 1 });
        expect(transaction.set.mock.lastCall?.[1]).toEqual({
            id: "o1",
            userId: "u1",
            items: [{ ...item, name: "Pelota", price: 500 }],
            total: 1000,
            status: "pending",
            createdAt: "ahora",
            updatedAt: "ahora",
        });
    });

    it("el converter no guarda el id como campo", () => {
        expect(orderConverter.toFirestore({ id: "o1", total: 1 } as never)).toEqual({ total: 1 });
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

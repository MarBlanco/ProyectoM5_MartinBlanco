import { addDoc, deleteDoc, getDoc, getDocs, limit, orderBy, startAfter, updateDoc, where } from "firebase/firestore";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
    createProduct,
    deleteProduct,
    getProductById,
    listProducts,
    updateProduct,
} from "@/services/products.service";

vi.mock("@/config/firebase", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
    addDoc: vi.fn(),
    collection: vi.fn(),
    deleteDoc: vi.fn(),
    doc: vi.fn((_db, path, id) => `${path}/${id}`),
    endAt: vi.fn(),
    getDoc: vi.fn(),
    getDocs: vi.fn(),
    limit: vi.fn(),
    orderBy: vi.fn(),
    query: vi.fn(),
    serverTimestamp: () => "ahora",
    startAfter: vi.fn(),
    startAt: vi.fn(),
    updateDoc: vi.fn(),
    where: vi.fn(),
}));

const document = (id: string, data: object) => ({ id, data: () => data, exists: () => true });
const data = {
    name: "Pelota Nueva",
    description: "",
    price: 10,
    stock: 1,
    categoryId: "deportes" as const,
    imageUrl: "",
};

beforeEach(() => vi.clearAllMocks());

describe("products.service", () => {
    it("AC-15: pide uno de más para saber si hay página siguiente", async () => {
        const docs = [1, 2, 3].map((n) => document(`p${n}`, { name: `P${n}` }));
        vi.mocked(getDocs).mockResolvedValue({ docs } as never);

        const result = await listProducts({ categoryId: "deportes", pageSize: 2, cursor: docs[0] as never });

        expect(where).toHaveBeenCalledWith("categoryId", "==", "deportes");
        expect(orderBy).toHaveBeenCalledWith("nameLower");
        expect(startAfter).toHaveBeenCalledWith(docs[0]);
        expect(limit).toHaveBeenCalledWith(3);
        expect(result.items.map((item) => item.id)).toEqual(["p1", "p2"]);
        expect(result.hasNextPage).toBe(true);
    });

    it("completa los campos que falten y devuelve null si no existe", async () => {
        vi.mocked(getDoc).mockResolvedValueOnce(document("p1", { name: "Aro" }) as never);
        await expect(getProductById("p1")).resolves.toMatchObject({ nameLower: "aro", price: 0, imageUrl: "" });

        vi.mocked(getDoc).mockResolvedValueOnce({ exists: () => false } as never);
        await expect(getProductById("x")).resolves.toBeNull();
    });

    it("guarda los campos derivados al crear y editar, y borra por id", async () => {
        vi.mocked(addDoc).mockResolvedValue({ id: "p9" } as never);

        await expect(createProduct(data)).resolves.toBe("p9");
        expect(addDoc).toHaveBeenCalledWith(
            undefined,
            expect.objectContaining({ nameLower: "pelota nueva", category: "Deportes", rating: 0 })
        );

        await updateProduct("p9", data);
        expect(updateDoc).toHaveBeenCalledWith("products/p9", expect.objectContaining({ updatedAt: "ahora" }));

        await deleteProduct("p9");
        expect(deleteDoc).toHaveBeenCalledWith("products/p9");
    });
});

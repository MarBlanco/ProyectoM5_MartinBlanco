import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    endAt,
    getDoc,
    getDocs,
    limit,
    orderBy,
    query,
    serverTimestamp,
    startAfter,
    startAt,
    updateDoc,
    where,
    type DocumentSnapshot,
    type QueryConstraint,
} from "firebase/firestore";

import { db } from "@/config/firebase";
import type { Product } from "@/types/product.types";
import { categories } from "@/utils/categories";

export type ListProductsParams = {
    categoryId?: string | null;
    searchPrefix?: string; // en minúsculas
    pageSize?: number;
    cursor?: DocumentSnapshot | null;
};

export type ListProductsResult = {
    items: Product[];
    lastDoc: DocumentSnapshot | null;
    hasNextPage: boolean;
};

// Centraliza el id (vive fuera del documento) y los valores por defecto.
function mapProduct(document: DocumentSnapshot): Product {
    const data = document.data() ?? {};

    return {
        id: document.id,
        name: typeof data.name === "string" ? data.name : "",
        nameLower:
            typeof data.nameLower === "string" ? data.nameLower : String(data.name ?? "").toLowerCase(),
        description: typeof data.description === "string" ? data.description : "",
        price: typeof data.price === "number" ? data.price : 0,
        stock: typeof data.stock === "number" ? data.stock : 0,
        category: typeof data.category === "string" ? data.category : "",
        categoryId: data.categoryId,
        rating: typeof data.rating === "number" ? data.rating : 0,
        imageUrl: typeof data.imageUrl === "string" ? data.imageUrl : "",
    };
}

// Consulta del catálogo: filtro por categoría, búsqueda por prefijo sobre nameLower (Firestore no busca
// texto libre) y paginación por cursor, sin traer toda la colección.
export async function listProducts(params: ListProductsParams = {}): Promise<ListProductsResult> {
    const { categoryId, searchPrefix, pageSize = 10, cursor } = params;
    const constraints: QueryConstraint[] = [];

    if (categoryId) constraints.push(where("categoryId", "==", categoryId));

    // Paginar exige ordenar siempre.
    constraints.push(orderBy("nameLower"));

    if (searchPrefix && searchPrefix.length >= 2) {
        constraints.push(startAt(searchPrefix));
        constraints.push(endAt(`${searchPrefix}\uf8ff`));
    }

    if (cursor) constraints.push(startAfter(cursor));

    // Se pide uno más para saber si hay página siguiente.
    constraints.push(limit(pageSize + 1));

    const snapshot = await getDocs(query(collection(db, "products"), ...constraints));
    const pageDocs = snapshot.docs.slice(0, pageSize);

    return {
        items: pageDocs.map(mapProduct),
        lastDoc: pageDocs.at(-1) ?? null,
        hasNextPage: snapshot.docs.length > pageSize,
    };
}

export type ProductData = Pick<
    Product,
    "name" | "description" | "price" | "stock" | "categoryId" | "imageUrl"
>;

// Campos derivados: nameLower para buscar y category para mostrar.
const toDocument = (data: ProductData) => ({
    ...data,
    nameLower: data.name.toLowerCase(),
    category: categories[data.categoryId],
    updatedAt: serverTimestamp(),
});

export async function createProduct(data: ProductData): Promise<string> {
    const reference = await addDoc(collection(db, "products"), {
        ...toDocument(data),
        rating: 0,
        createdAt: serverTimestamp(),
    });

    return reference.id;
}

export async function updateProduct(productId: string, data: ProductData): Promise<void> {
    await updateDoc(doc(db, "products", productId), toDocument(data));
}

export async function deleteProduct(productId: string): Promise<void> {
    await deleteDoc(doc(db, "products", productId));
}

/** Devuelve null si no existe un producto con ese id. */
export async function getProductById(productId: string): Promise<Product | null> {
    const snapshot = await getDoc(doc(db, "products", productId));

    return snapshot.exists() ? mapProduct(snapshot) : null;
}

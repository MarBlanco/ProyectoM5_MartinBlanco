import {
    collection,
    doc,
    endAt,
    getDoc,
    getDocs,
    limit,
    orderBy,
    query,
    startAfter,
    startAt,
    where,
    type DocumentSnapshot,
} from "firebase/firestore";

import { db } from "../config/firebase";
import type { Product } from "../types/Product";

export interface ProductQueryParams {
    categoryId?: string | null;
    searchPrefix?: string;
    pageSize: number;
    cursor?: DocumentSnapshot | null;
}

export interface ProductsResult {
    items: Product[];
    lastDoc: DocumentSnapshot | null;
}

const mapProduct = (document: DocumentSnapshot): Product => {
    const data = document.data() ?? {};

    return {
        id: document.id,
        name: typeof data.name === "string" ? data.name : "",
        nameLower:
            typeof data.nameLower === "string"
                ? data.nameLower
                : String(data.name ?? "").toLowerCase(),
        description: typeof data.description === "string" ? data.description : "",
        price: typeof data.price === "number" ? data.price : 0,
        stock: typeof data.stock === "number" ? data.stock : 0,
        category: typeof data.category === "string" ? data.category : "",
        categoryId: typeof data.categoryId === "string" ? data.categoryId : "",
        rating: typeof data.rating === "number" ? data.rating : 0,
        imageUrl: typeof data.imageUrl === "string" ? data.imageUrl : "",
    };
};

export const ProductsService = {
    /** Devuelve null si no existe un producto con ese id. */
    async getProduct(productId: string): Promise<Product | null> {
        const snapshot = await getDoc(doc(db, "products", productId));

        return snapshot.exists() ? mapProduct(snapshot) : null;
    },

    async listProducts(params: ProductQueryParams): Promise<ProductsResult> {
        const productsRef = collection(db, "products");

        const constraints = [];

        if (params.categoryId) {
            constraints.push(where("categoryId", "==", params.categoryId));
        }

        constraints.push(orderBy("nameLower"));

        const searchPrefix = params.searchPrefix?.trim().toLowerCase();

        if (searchPrefix) {
            constraints.push(startAt(searchPrefix));
            constraints.push(endAt(`${searchPrefix}\uf8ff`));
        }

        if (params.cursor) {
            constraints.push(startAfter(params.cursor));
        }

        constraints.push(limit(params.pageSize));

        const productsQuery = query(productsRef, ...constraints);
        const snapshot = await getDocs(productsQuery);

        const items = snapshot.docs.map(mapProduct);
        const lastDoc = snapshot.docs[snapshot.docs.length - 1] ?? null;

        return {
            items,
            lastDoc,
        };
    },
};
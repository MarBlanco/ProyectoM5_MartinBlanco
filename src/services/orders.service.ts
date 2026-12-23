import {
    collection,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    runTransaction,
    serverTimestamp,
    where,
    type DocumentData,
} from "firebase/firestore";

import { db } from "@/config/firebase";
import type { CartItem } from "@/types/CartItem";
import type { Order, OrderItem } from "@/types/Order";

/** Algún producto no tiene stock suficiente o ya no existe. */
export class StockError extends Error {
    constructor(productName: string) {
        super(`No hay stock suficiente de ${productName}.`);
        this.name = "StockError";
    }
}

const mapOrder = (id: string, data: DocumentData): Order => ({
    id,
    userId: data.userId,
    items: data.items ?? [],
    total: data.total,
    status: data.status,
    createdAt: data.createdAt?.toDate() ?? null,
});

export const OrdersService = {
    async listOrders(userId: string): Promise<Order[]> {
        const snapshot = await getDocs(
            query(collection(db, "orders"), where("userId", "==", userId), orderBy("createdAt", "desc"))
        );

        return snapshot.docs.map((document) => mapOrder(document.id, document.data()));
    },

    async getOrder(orderId: string): Promise<Order | null> {
        const snapshot = await getDoc(doc(db, "orders", orderId));

        return snapshot.exists() ? mapOrder(snapshot.id, snapshot.data()) : null;
    },

    // El id se genera antes de escribir: un reintento usa el mismo (ADR-008).
    newOrderId: () => doc(collection(db, "orders")).id,

    async createOrder(orderId: string, userId: string, items: CartItem[]): Promise<void> {
        const orderRef = doc(db, "orders", orderId);

        await runTransaction(db, async (transaction) => {
            // Todas las lecturas van antes de las escrituras.
            if ((await transaction.get(orderRef)).exists()) return;

            const lines = await Promise.all(
                items.map(async ({ productId, quantity }) => {
                    const productRef = doc(db, "products", productId);
                    const data = (await transaction.get(productRef)).data();

                    if (!data || data.stock < quantity) {
                        throw new StockError(data?.name ?? "un producto que ya no existe");
                    }

                    // Nombre y precio salen de esta lectura, no del carrito.
                    const orderItem: OrderItem = {
                        productId,
                        name: data.name,
                        priceAtPurchase: data.price,
                        imageUrl: data.imageUrl ?? "",
                        quantity,
                    };

                    return { productRef, stock: data.stock - quantity, orderItem };
                })
            );

            for (const { productRef, stock } of lines) {
                transaction.update(productRef, { stock });
            }

            transaction.set(orderRef, {
                userId,
                items: lines.map((line) => line.orderItem),
                total: lines.reduce(
                    (sum, { orderItem }) => sum + orderItem.priceAtPurchase * orderItem.quantity,
                    0
                ),
                status: "pending",
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
        });
    },
};

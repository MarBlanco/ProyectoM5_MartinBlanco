import {
    collection,
    doc,
    getDoc,
    getDocs,
    onSnapshot,
    orderBy,
    query,
    runTransaction,
    serverTimestamp,
    updateDoc,
    where,
    type FirestoreDataConverter,
} from "firebase/firestore";

import { db } from "@/config/firebase";
import type {
    CreateOrderData,
    Order,
    OrderFirestore,
    OrderItem,
    OrderStatus,
} from "@/types/order.types";

/** Algún producto no tiene stock suficiente o ya no existe. */
export class StockError extends Error {
    constructor(productName: string) {
        super(`No hay stock suficiente de ${productName}.`);
        this.name = "StockError";
    }
}

export const orderConverter: FirestoreDataConverter<Order> = {
    // El id es el nombre del documento, no un campo.
    toFirestore(order) {
        const data = { ...order };
        delete data.id;
        return data;
    },
    fromFirestore(snapshot) {
        const data = snapshot.data() as OrderFirestore;

        return {
            ...data,
            id: snapshot.id,
            createdAt: data.createdAt?.toDate() ?? null,
            updatedAt: data.updatedAt?.toDate() ?? null,
        };
    },
};

// El id se genera antes de escribir: un reintento usa el mismo (ADR-008).
export const newOrderId = () => doc(collection(db, "orders")).id;

// La compra es una transacción: verifica stock, lo descuenta y crea la orden todo junto, o no hace nada.
// Así dos personas no pueden comprar la última unidad.
export async function createOrderFromCart(data: CreateOrderData, orderId: string): Promise<string> {
    const orderRef = doc(db, "orders", orderId).withConverter(orderConverter);

    await runTransaction(db, async (transaction) => {
        // Todas las lecturas van antes de las escrituras.
        if ((await transaction.get(orderRef)).exists()) return;

        const lines = await Promise.all(
            data.items.map(async (item) => {
                const productRef = doc(db, "products", item.productId);
                const product = (await transaction.get(productRef)).data();

                if (!product || product.stock < item.quantity) {
                    throw new StockError(product?.name ?? "un producto que ya no existe");
                }

                // Nombre y precio salen de esta lectura, no del carrito.
                const orderItem: OrderItem = { ...item, name: product.name, price: product.price };

                return { productRef, stock: product.stock - item.quantity, orderItem };
            })
        );

        for (const { productRef, stock } of lines) {
            transaction.update(productRef, { stock });
        }

        transaction.set(orderRef, {
            id: orderId,
            userId: data.userId,
            items: lines.map((line) => line.orderItem),
            total: lines.reduce(
                (sum, { orderItem }) => sum + orderItem.price * orderItem.quantity,
                0
            ),
            status: "pending",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
    });

    return orderId;
}

export async function getOrderById(orderId: string): Promise<Order | null> {
    const snapshot = await getDoc(doc(db, "orders", orderId).withConverter(orderConverter));

    return snapshot.data() ?? null;
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
    const snapshot = await getDocs(
        query(
            collection(db, "orders").withConverter(orderConverter),
            where("userId", "==", userId),
            orderBy("createdAt", "desc")
        )
    );

    return snapshot.docs.map((document) => document.data());
}

// onSnapshot escucha en vivo: el panel se actualiza solo cuando cambia una orden.
/** Escucha en vivo todas las órdenes (o las de un estado). Devuelve cómo cortar. */
export function watchOrdersAdmin(
    { status }: { status?: OrderStatus },
    onChange: (orders: Order[]) => void,
    onError: (error: Error) => void
): () => void {
    return onSnapshot(
        query(
            collection(db, "orders").withConverter(orderConverter),
            ...(status ? [where("status", "==", status)] : []),
            orderBy("createdAt", "desc")
        ),
        (snapshot) => onChange(snapshot.docs.map((document) => document.data())),
        onError
    );
}

export async function updateOrderStatusAdmin(orderId: string, status: OrderStatus): Promise<void> {
    await updateDoc(doc(db, "orders", orderId), { status, updatedAt: serverTimestamp() });
}

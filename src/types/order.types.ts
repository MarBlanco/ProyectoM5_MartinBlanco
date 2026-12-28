import type { Timestamp } from "firebase/firestore";

// Tipos de la orden: primero se definen los types y sobre ellos se arman servicio, contexto y pantallas.
export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

// Copia del producto en el momento de la compra (snapshot).
export interface OrderItem {
    productId: string;
    name: string;
    price: number;
    imageUrl: string;
    categoryId: string;
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    createdAt: Date | null;
    updatedAt: Date | null;
}

export type OrderFirestore = Omit<Order, "id" | "createdAt" | "updatedAt"> & {
    createdAt: Timestamp | null;
    updatedAt: Timestamp | null;
};

export type CreateOrderData = Pick<Order, "userId" | "items" | "total">;

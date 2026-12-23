export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

export interface OrderItem {
    productId: string;
    name: string;
    priceAtPurchase: number;
    imageUrl: string;
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    createdAt: Date | null;
}

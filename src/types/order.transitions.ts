import type { OrderStatus } from "./order.types";

// firestore.rules repite esta tabla: si cambia una, cambia la otra.
export const transitions: Record<OrderStatus, OrderStatus[]> = {
    pending: ["processing", "cancelled"],
    processing: ["completed", "cancelled"],
    completed: [],
    cancelled: [],
};

export const canTransition = (from: OrderStatus, to: OrderStatus) => transitions[from].includes(to);

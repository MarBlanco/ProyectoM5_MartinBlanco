import type { OrderStatus } from "@/types/order.types";

export const statusLabels: Record<OrderStatus, string> = {
    pending: "Pendiente",
    processing: "En preparación",
    completed: "Completada",
    cancelled: "Cancelada",
};

export const formatDate = (date: Date | null) =>
    date ? date.toLocaleDateString("es-AR") : "Sin fecha";

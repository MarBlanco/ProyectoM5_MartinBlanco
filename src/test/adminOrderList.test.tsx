import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AdminOrderList } from "@/components/admin/AdminOrderList";
import { OrdersProvider } from "@/contexts/orders/OrdersProvider";
import { updateOrderStatusAdmin, watchOrdersAdmin } from "@/services/orders.service";
import { canTransition } from "@/types/order.transitions";
import type { Order, OrderStatus } from "@/types/order.types";

const user = { uid: "a1", role: "admin" };
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user, loading: false }) }));
vi.mock("@/services/orders.service", () => ({ updateOrderStatusAdmin: vi.fn(), watchOrdersAdmin: vi.fn() }));

const watch = vi.mocked(watchOrdersAdmin);
const change = vi.mocked(updateOrderStatusAdmin);
const stop = vi.fn();

const order = (id: string, status: OrderStatus): Order => ({
    id,
    userId: "u1",
    items: [{ productId: "p1", name: "Pelota", price: 500, imageUrl: "", categoryId: "deportes", quantity: 2 }],
    total: 1000,
    status,
    createdAt: new Date(2026, 11, 23),
    updatedAt: null,
});

// Simula lo que manda Firestore en cada cambio.
const emit = (orders: Order[]) => act(() => watch.mock.lastCall![1](orders));

const view = () =>
    render(
        <OrdersProvider>
            <AdminOrderList />
        </OrdersProvider>
    );

const select = (id: string) => screen.getByLabelText(`Estado de la orden ${id}`);

beforeEach(() => {
    watch.mockReset().mockReturnValue(stop);
    change.mockReset().mockResolvedValue();
    stop.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("órdenes del admin", () => {
    it("AC-46: lista todas y filtra por estado", () => {
        view();
        emit([order("o1", "pending")]);
        expect(screen.getByText("2 × Pelota")).toBeInTheDocument();

        fireEvent.change(screen.getByLabelText("Filtrar por estado"), { target: { value: "completed" } });

        expect(stop).toHaveBeenCalled();
        expect(watch.mock.lastCall![0]).toEqual({ status: "completed" });
    });

    it("AC-47: se actualiza en vivo y corta la escucha al salir", () => {
        const { unmount } = view();
        emit([]);
        expect(screen.getByText("No hay órdenes.")).toBeInTheDocument();

        emit([order("o2", "pending")]);
        expect(screen.getByText("Orden o2")).toBeInTheDocument();

        unmount();
        expect(stop).toHaveBeenCalled();
    });

    it("AC-48: ofrece solo las transiciones válidas", async () => {
        view();
        emit([order("o1", "pending"), order("o2", "completed")]);

        const options = within(select("o1")).getAllByRole("option");
        expect(options.map((option) => option.textContent)).toEqual(["Pendiente", "En preparación", "Cancelada"]);
        expect(select("o2")).toBeDisabled();

        await act(async () => {
            fireEvent.change(select("o1"), { target: { value: "processing" } });
        });
        expect(change).toHaveBeenCalledWith("o1", "processing");

        expect(canTransition("processing", "completed")).toBe(true);
        expect(canTransition("pending", "completed")).toBe(false);
        expect(canTransition("cancelled", "pending")).toBe(false);
    });

    it("avisa si el cambio falla o no se puede escuchar", async () => {
        change.mockRejectedValue(new Error("permission-denied"));
        view();
        emit([order("o1", "pending")]);

        await act(async () => {
            fireEvent.change(select("o1"), { target: { value: "cancelled" } });
        });
        expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cambiar el estado");

        act(() => watch.mock.lastCall![2](new Error("sin índice")));
        expect(screen.getByText("No se pudieron cargar las órdenes.")).toBeInTheDocument();
    });
});

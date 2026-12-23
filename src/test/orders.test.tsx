import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { OrdersProvider } from "@/contexts/orders/OrdersProvider";
import { OrderDetailPage } from "@/pages/OrderDetailPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { getOrderById, getOrdersByUser } from "@/services/orders.service";
import type { Order } from "@/types/order.types";

vi.mock("@/config/firebase", () => ({ db: {} }));
const user = { uid: "u1", role: "customer" };
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user, loading: false }) }));

vi.mock("@/services/orders.service", () => ({ getOrderById: vi.fn(), getOrdersByUser: vi.fn() }));

const list = vi.mocked(getOrdersByUser);
const get = vi.mocked(getOrderById);

const order: Order = {
    id: "o1",
    userId: "u1",
    items: [{ productId: "p1", name: "Pelota", price: 500, imageUrl: "", categoryId: "deportes", quantity: 2 }],
    total: 1000,
    status: "pending",
    createdAt: new Date(2026, 11, 23),
    updatedAt: null,
};

function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <OrdersProvider>
                <Routes>
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/orders/:orderId" element={<OrderDetailPage />} />
                </Routes>
            </OrdersProvider>
        </MemoryRouter>
    );
}

beforeEach(() => {
    list.mockReset().mockResolvedValue([order]);
    get.mockReset().mockResolvedValue(order);
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("órdenes del cliente", () => {
    it("AC-32: lista las órdenes propias", async () => {
        renderAt("/orders");

        expect(await screen.findByRole("link", { name: "Orden o1" })).toHaveAttribute("href", "/orders/o1");
        expect(screen.getByText("Pendiente")).toBeInTheDocument();
        expect(list).toHaveBeenCalledWith("u1");
    });

    it("AC-33: el detalle muestra el precio de la compra", async () => {
        renderAt("/orders/o1");

        expect(await screen.findByText("2 × Pelota ($500 c/u)")).toBeInTheDocument();
        expect(screen.getByText("Total: $1.000")).toBeInTheDocument();
    });

    it("AC-34: sin órdenes enlaza al catálogo", async () => {
        list.mockResolvedValue([]);
        renderAt("/orders");

        expect(await screen.findByRole("link", { name: "Ver el catálogo" })).toBeInTheDocument();
    });

    it("AC-35: una orden ajena se muestra como no encontrada", async () => {
        get.mockRejectedValue(new Error("permission-denied"));
        renderAt("/orders/ajena");

        expect(await screen.findByRole("heading", { name: "Orden no encontrada" })).toBeInTheDocument();
    });

    it("si falla la lista se puede reintentar", async () => {
        list.mockRejectedValueOnce(new Error("sin red"));
        renderAt("/orders");

        expect(await screen.findByRole("button", { name: "Intentar nuevamente" })).toBeInTheDocument();
    });
});

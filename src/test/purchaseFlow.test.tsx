import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CartProvider } from "@/contexts/cart/CartProvider";
import { FavoritesProvider } from "@/contexts/favorites/FavoritesProvider";
import { OrdersProvider } from "@/contexts/orders/OrdersProvider";
import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { ThemeProvider } from "@/contexts/theme/ThemeProvider";
import { AppRoutes } from "@/routes/AppRoutes";
import { loadCart, saveCart } from "@/services/cart.service";
import { createOrderFromCart } from "@/services/orders.service";
import { listProducts } from "@/services/products.service";

import { makeProduct } from "./fixtures";

vi.mock("@/config/firebase", () => ({ db: {} }));
vi.mock("@/services/cart.service", () => ({ loadCart: vi.fn(), saveCart: vi.fn() }));
vi.mock("@/services/products.service", () => ({ getProductById: vi.fn(), listProducts: vi.fn() }));
vi.mock("@/services/orders.service", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/services/orders.service")>()),
    createOrderFromCart: vi.fn(),
    newOrderId: () => "orden-1",
}));
const user = { uid: "u1", role: "customer", email: "ana@mail.com", displayName: "Ana" };
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user, loading: false }) }));

const create = vi.mocked(createOrderFromCart);

const click = async (role: "button" | "link", name: string) => {
    fireEvent.click(await screen.findByRole(role, { name }));
    await act(async () => {});
};

beforeEach(() => {
    vi.mocked(loadCart).mockResolvedValue([]);
    vi.mocked(saveCart).mockResolvedValue();
    vi.mocked(listProducts).mockResolvedValue({ items: [makeProduct(1)], lastDoc: null, hasNextPage: false });
    create.mockReset().mockImplementation(async (_data, orderId) => orderId);
});

// Test de integración: recorre la compra completa como lo haría una persona.
describe("flujo de compra", () => {
    it("del catálogo a la orden confirmada, con los providers reales", async () => {
        render(
            <MemoryRouter initialEntries={["/products"]}>
                <ProductsProvider>
                    <FavoritesProvider>
                        <CartProvider>
                            <OrdersProvider>
                                <ThemeProvider>
                                    <AppRoutes />
                                </ThemeProvider>
                            </OrdersProvider>
                        </CartProvider>
                    </FavoritesProvider>
                </ProductsProvider>
            </MemoryRouter>
        );

        await click("button", "Agregar al carrito");
        await click("button", "Confirmar");
        await click("link", "Carrito (1)");
        await click("link", "Continuar compra");
        await click("button", "Confirmar compra");

        expect(await screen.findByText("orden-1")).toBeInTheDocument();
        expect(create).toHaveBeenCalledWith(
            expect.objectContaining({ userId: "u1", total: 1000 }),
            "orden-1"
        );
        expect(screen.getByRole("link", { name: "Carrito (0)" })).toBeInTheDocument();
    });
});

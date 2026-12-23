import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CartProvider } from "@/contexts/cart/CartProvider";
import { OrdersProvider } from "@/contexts/orders/OrdersProvider";
import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { OrderSuccessPage } from "@/pages/OrderSuccessPage";
import { loadCart, saveCart } from "@/services/cart.service";
import { createOrderFromCart, newOrderId, StockError } from "@/services/orders.service";
import { getProductById, listProducts } from "@/services/products.service";

import { makeProduct } from "./fixtures";

vi.mock("@/config/firebase", () => ({ db: {} }));
vi.mock("@/services/cart.service", () => ({ loadCart: vi.fn(), saveCart: vi.fn() }));
vi.mock("@/services/products.service", () => ({ getProductById: vi.fn(), listProducts: vi.fn() }));
vi.mock("@/services/orders.service", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/services/orders.service")>()),
    createOrderFromCart: vi.fn(),
    newOrderId: vi.fn(),
}));
const user = { uid: "u1", role: "customer" };
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user, loading: false }) }));

const create = vi.mocked(createOrderFromCart);

async function renderCheckout() {
    render(
        <MemoryRouter initialEntries={["/checkout"]}>
            <ProductsProvider>
                <CartProvider>
                    <OrdersProvider>
                        <Routes>
                            <Route path="/checkout" element={<CheckoutPage />} />
                            <Route path="/checkout/success/:orderId" element={<OrderSuccessPage />} />
                        </Routes>
                    </OrdersProvider>
                </CartProvider>
            </ProductsProvider>
        </MemoryRouter>
    );
    await act(async () => {});
}

const confirm = () =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Confirmar compra" }));
    });

beforeEach(() => {
    vi.mocked(loadCart).mockResolvedValue([{ productId: "p1", quantity: 2 }]);
    vi.mocked(saveCart).mockResolvedValue();
    vi.mocked(getProductById).mockResolvedValue(makeProduct(1));
    vi.mocked(listProducts).mockResolvedValue({ items: [], lastDoc: null, hasNextPage: false });
    create.mockReset().mockImplementation(async (_data, orderId) => orderId);
    let next = 0;
    vi.mocked(newOrderId).mockReset().mockImplementation(() => `orden-${++next}`);
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("checkout", () => {
    it("AC-27 y 31: muestra el total, crea la orden y vacía el carrito", async () => {
        await renderCheckout();
        expect(screen.getByText("Total: $2.000")).toBeInTheDocument();

        await confirm();

        expect(screen.getByText("orden-1")).toBeInTheDocument();
        expect(saveCart).toHaveBeenLastCalledWith("u1", []);
    });

    it("AC-29: un doble clic crea una sola orden", async () => {
        create.mockReturnValue(new Promise(() => {}));
        await renderCheckout();
        const button = screen.getByRole("button", { name: "Confirmar compra" });

        await act(async () => {
            fireEvent.click(button);
            fireEvent.click(button);
        });

        expect(create).toHaveBeenCalledTimes(1);
    });

    it("AC-30: si falla conserva el carrito y reintenta con el mismo id", async () => {
        create.mockRejectedValueOnce(new Error("sin red"));
        await renderCheckout();
        await confirm();

        expect(screen.getByRole("alert")).toHaveTextContent("Tu carrito sigue guardado.");
        expect(screen.getByText("Total: $2.000")).toBeInTheDocument();

        await confirm();

        expect(create.mock.calls.map((call) => call[1])).toEqual(["orden-1", "orden-1"]);
    });

    it("AC-50: informa qué producto no tiene stock", async () => {
        create.mockRejectedValueOnce(new StockError("Producto 1"));
        await renderCheckout();
        await confirm();

        expect(screen.getByRole("alert")).toHaveTextContent("No hay stock suficiente de Producto 1.");
    });
});

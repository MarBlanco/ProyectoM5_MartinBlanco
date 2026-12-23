import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CartProvider } from "@/contexts/cart/CartProvider";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ProductsService } from "@/services/products.service";

import { makeProduct } from "./fixtures";

vi.mock("@/services/products.service", () => ({
    ProductsService: { getProduct: vi.fn() },
}));
vi.mock("@/services/cart.service", () => ({ CartService: {} }));
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user: null }) }));

const get = vi.mocked(ProductsService.getProduct);

function renderDetail() {
    render(
        <MemoryRouter initialEntries={["/products/p1"]}>
            <CartProvider>
                <Routes>
                    <Route path="/products/:productId" element={<ProductDetailPage />} />
                </Routes>
            </CartProvider>
        </MemoryRouter>
    );
}

beforeEach(() => {
    get.mockReset().mockResolvedValue(makeProduct(1));
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("detalle de producto", () => {
    it("AC-18: muestra los datos y permite agregar al carrito", async () => {
        renderDetail();

        expect(await screen.findByRole("heading", { name: "Producto 1" })).toBeInTheDocument();
        expect(screen.getByText("Descripción 1")).toBeInTheDocument();
        expect(screen.getByText("Stock disponible: 5")).toBeInTheDocument();
        expect(get).toHaveBeenCalledWith("p1");

        fireEvent.click(screen.getByRole("button", { name: "Agregar al carrito" }));

        expect(screen.getByText("En tu carrito: 1")).toBeInTheDocument();
    });

    it("no permite agregar sin stock", async () => {
        get.mockResolvedValue(makeProduct(1, { stock: 0 }));
        renderDetail();

        expect(await screen.findByRole("button", { name: "Sin stock" })).toBeDisabled();
    });

    it("AC-19: un id inexistente lleva al catálogo", async () => {
        get.mockResolvedValue(null);
        renderDetail();

        expect(await screen.findByRole("heading", { name: "Producto no encontrado" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Volver al catálogo" })).toHaveAttribute("href", "/products");
    });

    it("si falla la carga se puede reintentar", async () => {
        get.mockRejectedValueOnce(new Error("sin red"));
        renderDetail();
        fireEvent.click(await screen.findByRole("button", { name: "Intentar nuevamente" }));

        expect(await screen.findByRole("heading", { name: "Producto 1" })).toBeInTheDocument();
    });
});

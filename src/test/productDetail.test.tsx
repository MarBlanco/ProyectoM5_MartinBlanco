import { fireEvent, screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { getProductById } from "@/services/products.service";

import { makeCartItem, makeProduct } from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";

vi.mock("@/services/products.service", () => ({ getProductById: vi.fn() }));

const get = vi.mocked(getProductById);

const renderDetail = (quantity = 0) =>
    renderWithProviders(
        <Routes>
            <Route path="/products/:id" element={<ProductDetailPage />} />
        </Routes>,
        { route: "/products/p1", cart: { items: quantity ? [makeCartItem(1, quantity)] : [] } }
    );

beforeEach(() => {
    get.mockReset().mockResolvedValue(makeProduct(1));
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("detalle de producto", () => {
    it("AC-18: muestra los datos y permite agregar al carrito", async () => {
        const { cart } = renderDetail(1);

        expect(await screen.findByRole("heading", { name: "Producto 1" })).toBeInTheDocument();
        expect(screen.getByText("Stock disponible: 5")).toBeInTheDocument();
        expect(screen.getByText("En tu carrito: 1")).toBeInTheDocument();
        expect(get).toHaveBeenCalledWith("p1");

        fireEvent.click(screen.getByRole("button", { name: "Agregar al carrito" }));

        expect(cart.addToCart).toHaveBeenCalledWith(makeProduct(1));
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

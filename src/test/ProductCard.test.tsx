import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ProductCard } from "@/components/commerce/ProductCard";

import { makeProduct } from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";

vi.mock("@/config/firebase", () => ({ db: {}, auth: {} }));

describe("ProductCard", () => {
    it("pide confirmación antes de agregar", () => {
        const product = makeProduct(1);
        const { cart } = renderWithProviders(<ProductCard product={product} layout="grid" />);

        fireEvent.click(screen.getByRole("button", { name: "Agregar al carrito" }));
        expect(cart.addToCart).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", { name: "Confirmar" }));

        expect(cart.addToCart).toHaveBeenCalledWith(product);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("AC-52: agrega el producto a favoritos", () => {
        const product = makeProduct(1);
        const { favorites } = renderWithProviders(<ProductCard product={product} layout="grid" />);

        fireEvent.click(screen.getByRole("button", { name: "Agregar a favoritos" }));

        expect(favorites.addFavorite).toHaveBeenCalledWith(product);
    });

    it("AC-22: no deja agregar más que el stock", () => {
        const product = makeProduct(1, { stock: 2 });
        renderWithProviders(<ProductCard product={product} layout="grid" />, {
            cart: { items: [{ product, quantity: 2 }] },
        });

        expect(screen.getByRole("button", { name: "Agregar al carrito" })).toBeDisabled();
    });

    it("sin stock el botón queda deshabilitado", () => {
        renderWithProviders(<ProductCard product={makeProduct(1, { stock: 0 })} layout="grid" />);

        expect(screen.getByRole("button", { name: "Sin stock" })).toBeDisabled();
    });
});

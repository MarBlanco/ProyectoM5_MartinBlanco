import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/auth/useAuth";
import { CartProvider } from "@/contexts/cart/CartProvider";
import { CartPage } from "@/pages/CartPage";
import { CartService } from "@/services/cart.service";
import { ProductsService } from "@/services/products.service";

import { makeProduct } from "./fixtures";

vi.mock("@/services/cart.service", () => ({
    CartService: { loadCart: vi.fn(), saveCart: vi.fn() },
}));
vi.mock("@/services/products.service", () => ({
    ProductsService: { getProduct: vi.fn() },
}));
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: vi.fn() }));

const load = vi.mocked(CartService.loadCart);
const save = vi.mocked(CartService.saveCart);

const item = (number: number, quantity: number) => ({ productId: `p${number}`, quantity, addedAt: 1 });
const stored = (owner: string) => JSON.parse(localStorage.getItem(`cart:${owner}`) ?? "null");

function session(uid: string | null) {
    vi.mocked(useAuth).mockReturnValue({
        user: uid ? { uid, email: "ana@mail.com", displayName: "Ana", role: "customer" } : null,
        loading: false,
        signUp: vi.fn(),
        signIn: vi.fn(),
        signInWithGoogle: vi.fn(),
        logout: vi.fn(),
    });
}

async function renderCart() {
    const view = () => (
        <MemoryRouter>
            <CartProvider>
                <CartPage />
            </CartProvider>
        </MemoryRouter>
    );
    const result = render(view());
    await act(async () => {});

    return () => act(async () => result.rerender(view()));
}

const click = (name: string) =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name }));
    });

beforeEach(() => {
    session("u1");
    load.mockReset().mockResolvedValue([item(1, 2)]);
    save.mockReset().mockResolvedValue();
    vi.mocked(ProductsService.getProduct).mockImplementation(async (id) => makeProduct(Number(id.slice(1))));
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("carrito", () => {
    it("AC-21: cambiar la cantidad recalcula el total y 0 elimina", async () => {
        await renderCart();
        expect(screen.getByText("Total: $2.000")).toBeInTheDocument();

        await click("Sumar una unidad de Producto 1");
        expect(screen.getByText("Total: $3.000")).toBeInTheDocument();

        for (let times = 0; times < 3; times++) await click("Restar una unidad de Producto 1");
        expect(screen.getByText("Tu carrito está vacío.")).toBeInTheDocument();
    });

    it("AC-23: un visitante conserva el carrito al recargar", async () => {
        session(null);
        localStorage.setItem("cart:guest", JSON.stringify([item(1, 2)]));
        await renderCart();

        expect(screen.getByText("Total: $2.000")).toBeInTheDocument();
        expect(save).not.toHaveBeenCalled();
    });

    it("AC-24: carga el de la nube, suma el del visitante y lo guarda", async () => {
        localStorage.setItem("cart:guest", JSON.stringify([item(2, 1)]));
        await renderCart();

        expect(screen.getByText("Total: $3.000")).toBeInTheDocument();
        expect(save).toHaveBeenLastCalledWith("u1", [item(1, 2), item(2, 1)]);
        expect(stored("guest")).toBeNull();
    });

    it("AC-6: al cerrar sesión no quedan sus datos en pantalla", async () => {
        const rerender = await renderCart();
        session(null);
        await rerender();

        expect(screen.getByText("Tu carrito está vacío.")).toBeInTheDocument();
    });

    it("si la nube falla usa el navegador y no la pisa", async () => {
        load.mockRejectedValue(new Error("sin red"));
        localStorage.setItem("cart:u1", JSON.stringify([item(1, 1)]));
        await renderCart();

        expect(screen.getByText("Total: $1.000")).toBeInTheDocument();
        expect(save).not.toHaveBeenCalled();
    });

    it("no deja continuar si la cantidad supera el stock", async () => {
        load.mockResolvedValue([item(1, 9)]);
        await renderCart();

        expect(screen.getByRole("alert")).toHaveTextContent("Quedan 5 en stock.");
        expect(screen.queryByRole("link", { name: "Continuar compra" })).not.toBeInTheDocument();
    });

    it("AC-26: el carrito vacío enlaza al catálogo", async () => {
        load.mockResolvedValue([]);
        await renderCart();

        expect(screen.getByRole("link", { name: "Ver el catálogo" })).toHaveAttribute("href", "/products");
    });
});

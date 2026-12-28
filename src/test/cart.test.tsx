import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/auth/useAuth";
import { CartProvider } from "@/contexts/cart/CartProvider";
import { CartPage } from "@/pages/CartPage";
import { loadCart, saveCart } from "@/services/cart.service";
import { getProductById } from "@/services/products.service";

import { customer, makeCartItem, makeProduct } from "./fixtures";

vi.mock("@/services/cart.service", () => ({ loadCart: vi.fn(), saveCart: vi.fn() }));
vi.mock("@/services/products.service", () => ({ getProductById: vi.fn() }));
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: vi.fn() }));

const load = vi.mocked(loadCart);
const save = vi.mocked(saveCart);

const ref = (number: number, quantity: number) => ({ productId: `p${number}`, quantity });
const store = (owner: string, ...items: ReturnType<typeof makeCartItem>[]) =>
    localStorage.setItem(`cart:${owner}`, JSON.stringify(items));

function session(signedIn: boolean) {
    vi.mocked(useAuth).mockReturnValue({
        user: signedIn ? customer : null,
        loading: false,
        signup: vi.fn(),
        signin: vi.fn(),
        signout: vi.fn(),
        signinWithGoogle: vi.fn(),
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
    session(true);
    load.mockReset().mockResolvedValue([ref(1, 2)]);
    save.mockReset().mockResolvedValue();
    vi.mocked(getProductById).mockImplementation(async (id) => makeProduct(Number(id.slice(1))));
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

    it("no dice que está vacío mientras se carga el carrito", async () => {
        load.mockReturnValue(new Promise(() => {}));
        await renderCart();

        expect(screen.getByRole("status")).toHaveTextContent("Cargando");
        expect(screen.queryByText("Tu carrito está vacío.")).not.toBeInTheDocument();
    });

    it("AC-23: un visitante conserva el carrito al recargar", async () => {
        session(false);
        store("guest", makeCartItem(1, 2));
        await renderCart();

        expect(screen.getByText("Total: $2.000")).toBeInTheDocument();
        expect(save).not.toHaveBeenCalled();
    });

    it("AC-24: une el de la nube con el del visitante y lo guarda", async () => {
        store("guest", makeCartItem(2, 1));
        await renderCart();

        expect(screen.getByText("Total: $3.000")).toBeInTheDocument();
        expect(save.mock.lastCall?.[1]).toHaveLength(2);
        expect(localStorage.getItem("cart:guest")).toBeNull();
    });

    it("AC-6: al cerrar sesión no quedan sus datos en pantalla", async () => {
        const rerender = await renderCart();
        session(false);
        await rerender();

        expect(screen.getByText("Tu carrito está vacío.")).toBeInTheDocument();
    });

    it("si la nube falla usa el navegador y no la pisa", async () => {
        load.mockRejectedValue(new Error("sin red"));
        store("u1", makeCartItem(1, 1));
        await renderCart();

        expect(screen.getByText("Total: $1.000")).toBeInTheDocument();
        expect(save).not.toHaveBeenCalled();
    });

    it("no deja continuar si la cantidad supera el stock", async () => {
        load.mockResolvedValue([ref(1, 9)]);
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

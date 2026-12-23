import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CartProvider } from "@/contexts/cart/CartProvider";
import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { ProductsPage } from "@/pages/ProductsPage";
import { ProductsService } from "@/services/products.service";

import { makeProduct } from "./fixtures";

vi.mock("@/services/products.service", () => ({
    ProductsService: { listProducts: vi.fn() },
}));
vi.mock("@/services/cart.service", () => ({ CartService: {} }));
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: () => ({ user: null }) }));

const list = vi.mocked(ProductsService.listProducts);

const page = (from: number, size: number) => ({
    items: Array.from({ length: size }, (_, index) => makeProduct(from + index)),
    lastDoc: {} as never,
});

async function renderCatalog() {
    render(
        <MemoryRouter>
            <ProductsProvider>
                <CartProvider>
                    <ProductsPage />
                </CartProvider>
            </ProductsProvider>
        </MemoryRouter>
    );
    await act(async () => {});
}

const click = (name: string) =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name }));
    });

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

const type = (value: string) =>
    fireEvent.change(screen.getByLabelText("Buscar productos"), { target: { value } });

beforeEach(() => {
    vi.useFakeTimers();
    list.mockReset().mockResolvedValue(page(1, 2));
    vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => vi.useRealTimers());

describe("catálogo", () => {
    it("AC-12: muestra skeletons mientras carga", async () => {
        list.mockReturnValue(new Promise(() => {}));
        await renderCatalog();

        expect(screen.getByRole("status")).toHaveTextContent("Cargando productos...");
    });

    it("AC-13: filtra por categoría", async () => {
        await renderCatalog();
        await act(async () => {
            fireEvent.change(screen.getByLabelText("Filtrar por categoría"), {
                target: { value: "deportes" },
            });
        });

        expect(list).toHaveBeenLastCalledWith(expect.objectContaining({ categoryId: "deportes" }));
    });

    it("AC-14: busca a los 400 ms y desde 2 caracteres", async () => {
        await renderCatalog();

        type("p");
        await wait(400);
        expect(list).toHaveBeenCalledTimes(1);

        type("pe");
        await wait(399);
        expect(list).toHaveBeenCalledTimes(1);
        await wait(1);
        expect(list).toHaveBeenLastCalledWith(expect.objectContaining({ searchPrefix: "pe" }));
    });

    it("AC-15: Cargar más agrega sin duplicar", async () => {
        list.mockResolvedValueOnce(page(1, 20)).mockResolvedValueOnce(page(20, 2));
        await renderCatalog();
        await click("Cargar más");

        expect(screen.getAllByRole("article")).toHaveLength(21);
    });

    it("AC-16: sin resultados permite limpiar la búsqueda", async () => {
        await renderCatalog();
        list.mockResolvedValueOnce({ items: [], lastDoc: null });
        type("zz");
        await wait(400);
        await click("Limpiar búsqueda");
        await wait(400);

        expect(screen.getAllByRole("article")).toHaveLength(2);
    });

    it("AC-17: si falla la primera carga se puede reintentar", async () => {
        list.mockRejectedValueOnce(new Error("sin red"));
        await renderCatalog();
        await click("Intentar nuevamente");

        expect(screen.getAllByRole("article")).toHaveLength(2);
    });

    it("AC-17: si falla Cargar más la lista se conserva", async () => {
        list.mockResolvedValueOnce(page(1, 20)).mockRejectedValueOnce(new Error("sin red"));
        await renderCatalog();
        await click("Cargar más");

        expect(screen.getAllByRole("article")).toHaveLength(20);
        expect(screen.getByRole("alert")).toHaveTextContent("No se pudieron cargar más productos.");
        expect(screen.getByRole("button", { name: "Cargar más" })).toBeEnabled();
    });
});

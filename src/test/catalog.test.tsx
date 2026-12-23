import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { ProductsPage } from "@/pages/ProductsPage";
import { listProducts } from "@/services/products.service";

import { makeProduct } from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";

vi.mock("@/services/products.service", () => ({ listProducts: vi.fn() }));

const list = vi.mocked(listProducts);

const page = (from: number, size: number, hasNextPage = false) => ({
    items: Array.from({ length: size }, (_, index) => makeProduct(from + index)),
    lastDoc: { id: `p${from + size - 1}` } as never,
    hasNextPage,
});

async function renderCatalog() {
    renderWithProviders(
        <ProductsProvider>
            <ProductsPage />
        </ProductsProvider>
    );
    await act(async () => {});
}

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const change = (label: string, value: string) =>
    act(async () => {
        fireEvent.change(screen.getByLabelText(label), { target: { value } });
    });
const click = (name: string) =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name }));
    });
const lastParams = () => list.mock.lastCall?.[0];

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
        await change("Filtrar por categoría", "tecnologia");

        expect(lastParams()).toMatchObject({ categoryId: "tecnologia" });
    });

    it("AC-14: busca a los 400 ms y desde 2 caracteres", async () => {
        await renderCatalog();

        await change("Buscar productos", "pe");
        await wait(399);
        expect(list).toHaveBeenCalledTimes(1);
        await wait(1);
        expect(lastParams()).toMatchObject({ searchPrefix: "pe" });
    });

    it("AC-15: avanza y vuelve de página con cursores", async () => {
        list.mockResolvedValueOnce(page(1, 10, true)).mockResolvedValueOnce(page(11, 2));
        await renderCatalog();
        await click("Siguiente");

        expect(lastParams()).toMatchObject({ cursor: { id: "p10" } });
        expect(screen.getAllByRole("article")).toHaveLength(2);
        expect(screen.getByRole("button", { name: "Siguiente" })).toBeDisabled();

        await click("Anterior");

        expect(lastParams()).toMatchObject({ cursor: null });
    });

    it("AC-16: sin resultados permite limpiar la búsqueda", async () => {
        await renderCatalog();
        list.mockResolvedValueOnce({ items: [], lastDoc: null, hasNextPage: false });
        await change("Buscar productos", "zz");
        await wait(400);
        await click("Limpiar búsqueda");
        await wait(400);

        expect(screen.getAllByRole("article")).toHaveLength(2);
    });

    it("AC-17: si falla se puede reintentar", async () => {
        list.mockRejectedValueOnce(new Error("sin red"));
        await renderCatalog();
        await click("Intentar nuevamente");

        expect(screen.getAllByRole("article")).toHaveLength(2);
    });
});

import { act, fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AdminProductList } from "@/components/admin/AdminProductList";
import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { deleteProduct, listProducts } from "@/services/products.service";

import { makeProduct } from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";

vi.mock("@/services/products.service", () => ({ listProducts: vi.fn(), deleteProduct: vi.fn() }));

const remove = vi.mocked(deleteProduct);

async function renderList() {
    renderWithProviders(
        <ProductsProvider>
            <AdminProductList />
        </ProductsProvider>
    );
    await act(async () => {});
}

const click = (name: string) =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name }));
    });

beforeEach(() => {
    vi.mocked(listProducts).mockReset().mockResolvedValue({
        items: [makeProduct(1), makeProduct(2)],
        lastDoc: null,
        hasNextPage: false,
    });
    remove.mockReset().mockResolvedValue();
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("tabla de productos del admin", () => {
    it("AC-37: muestra nombre, precio, stock y acciones", async () => {
        await renderList();

        expect(screen.getByRole("cell", { name: "Producto 1" })).toBeInTheDocument();
        expect(screen.getAllByRole("link", { name: "Editar" })[0]).toHaveAttribute("href", "/admin/products/p1/edit");
    });

    it("AC-39: sin confirmación no borra", async () => {
        vi.spyOn(window, "confirm").mockReturnValue(false);
        await renderList();
        await click("Eliminar Producto 1");

        expect(remove).not.toHaveBeenCalled();
    });

    it("AC-39: muestra el estado solo en esa fila y vuelve a consultar", async () => {
        vi.spyOn(window, "confirm").mockReturnValue(true);
        let finish = () => {};
        remove.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)));
        await renderList();
        await click("Eliminar Producto 1");

        expect(screen.getByRole("button", { name: "Eliminar Producto 1" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Eliminar Producto 2" })).toBeEnabled();

        await act(async () => finish());

        expect(listProducts).toHaveBeenCalledTimes(2);
    });

    it("explica un error de permisos", async () => {
        vi.spyOn(window, "confirm").mockReturnValue(true);
        remove.mockRejectedValue(new Error("permission-denied"));
        await renderList();
        await click("Eliminar Producto 1");

        expect(screen.getByRole("alert")).toHaveTextContent("Revisá tus permisos.");
    });
});

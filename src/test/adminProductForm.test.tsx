import { act, fireEvent, screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AdminProductForm } from "@/components/admin/AdminProductForm";
import { ProductsProvider } from "@/contexts/products/ProductsProvider";
import { createProduct, getProductById, listProducts, updateProduct } from "@/services/products.service";

import { makeProduct } from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";

vi.mock("@/services/products.service", () => ({
    createProduct: vi.fn(),
    getProductById: vi.fn(),
    listProducts: vi.fn(),
    updateProduct: vi.fn(),
}));

const create = vi.mocked(createProduct);
const update = vi.mocked(updateProduct);

async function renderForm(route: string) {
    renderWithProviders(
        <ProductsProvider>
            <Routes>
                <Route path="/admin/products/new" element={<AdminProductForm />} />
                <Route path="/admin/products/:id/edit" element={<AdminProductForm />} />
                <Route path="/admin/products" element={<p>Lista</p>} />
            </Routes>
        </ProductsProvider>,
        { route }
    );
    await act(async () => {});
}

const type = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
const save = () =>
    act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    });

function fill() {
    type("Nombre", "Pelota");
    type("Precio", "500");
    type("Stock", "3");
    type("Categoría", "deportes");
}

beforeEach(() => {
    vi.mocked(listProducts).mockResolvedValue({ items: [], lastDoc: null, hasNextPage: false });
    vi.mocked(getProductById).mockResolvedValue(makeProduct(1, { imageUrl: "foto.png" }));
    create.mockReset().mockResolvedValue("p9");
    update.mockReset().mockResolvedValue();
    vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("formulario de producto", () => {
    it("AC-38: valida los campos y no guarda", async () => {
        await renderForm("/admin/products/new");
        type("Precio", "0");
        type("Stock", "-1");
        await save();

        expect(screen.getAllByRole("alert")).toHaveLength(4);
        expect(create).not.toHaveBeenCalled();
    });

    it("crea y vuelve a la lista", async () => {
        await renderForm("/admin/products/new");
        fill();
        await save();

        expect(create).toHaveBeenCalledWith({
            name: "Pelota",
            description: "",
            price: 500,
            stock: 3,
            categoryId: "deportes",
            imageUrl: "",
        });
        expect(screen.getByText("Lista")).toBeInTheDocument();
    });

    it("AC-40: al editar precarga y conserva la imagen", async () => {
        await renderForm("/admin/products/p1/edit");
        expect(screen.getByLabelText("Nombre")).toHaveValue("Producto 1");
        await save();

        expect(update).toHaveBeenCalledWith("p1", expect.objectContaining({ imageUrl: "foto.png" }));
    });

    it("AC-41: explica el error y no pierde lo escrito", async () => {
        create.mockRejectedValue(new Error("permission-denied"));
        await renderForm("/admin/products/new");
        fill();
        await save();

        expect(screen.getByRole("alert")).toHaveTextContent("Revisá tus permisos");
        expect(screen.getByLabelText("Nombre")).toHaveValue("Pelota");
    });
});

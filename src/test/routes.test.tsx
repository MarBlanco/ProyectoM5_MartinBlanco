import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { AppRoutes } from "@/routes/AppRoutes";

// Las páginas con datos quedan fuera: acá se prueba solo el enrutado.
vi.mock("@/pages/ProductsPage", () => ({
    ProductsPage: () => <h1>Catálogo</h1>,
}));
vi.mock("@/pages/PlaygroundPage", () => ({
    PlaygroundPage: () => <h1>Playground</h1>,
}));

function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <AppRoutes />
        </MemoryRouter>
    );
}

describe("AppRoutes", () => {
    it.each(["/", "/products"])("muestra el catálogo en %s", (path) => {
        renderAt(path);

        expect(screen.getByRole("heading", { name: "Catálogo" })).toBeInTheDocument();
    });

    it("muestra la página 404 en una ruta inexistente", () => {
        renderAt("/no-existe");

        expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
    });
});

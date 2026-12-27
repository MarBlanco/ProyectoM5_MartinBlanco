import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/auth/useAuth";
import { ThemeProvider } from "@/contexts/theme/ThemeProvider";
import { AppRoutes } from "@/routes/AppRoutes";
import type { Role } from "@/types/auth.types";

// Las páginas con datos quedan fuera: acá se prueba solo el enrutado.
vi.mock("@/pages/ProductsPage", () => ({
    ProductsPage: () => <h1>Catálogo</h1>,
}));
vi.mock("@/pages/ProductDetailPage", () => ({
    ProductDetailPage: () => <h1>Detalle</h1>,
}));
vi.mock("@/pages/PlaygroundPage",() => ({
    PlaygroundPage: () => <h1>Playground</h1>,
}));

const setCategoryId = vi.fn();
vi.mock("@/contexts/products/useProducts", () => ({
    useProducts: () => ({ categoryId: "", setCategoryId }),
}));
vi.mock("@/contexts/cart/useCart", () => ({ useCart: () => ({ totalItems: 3 }) }));
vi.mock("@/contexts/favorites/useFavorites", () => ({ useFavorites: () => ({ items: [] }) }));
vi.mock("@/pages/FavoritesPage", () => ({ FavoritesPage: () => <h1>Favoritos</h1> }));
vi.mock("@/pages/CartPage", () => ({ CartPage: () => <h1>Carrito</h1> }));
vi.mock("@/pages/CheckoutPage", () => ({ CheckoutPage: () => <h1>Checkout</h1> }));
vi.mock("@/pages/OrdersPage", () => ({ OrdersPage: () => <h1>Órdenes</h1> }));
vi.mock("@/pages/OrderDetailPage", () => ({ OrderDetailPage: () => <h1>Orden</h1> }));
vi.mock("@/components/admin/AdminProductList", () => ({ AdminProductList: () => <h1>Tabla</h1> }));
vi.mock("@/components/admin/AdminProductForm", () => ({ AdminProductForm: () => <h1>Formulario</h1> }));
vi.mock("@/components/admin/AdminOrderList", () => ({ AdminOrderList: () => <h1>Pedidos</h1> }));
vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: vi.fn() }));
vi.mock("@/pages/SignInPage", () => ({
    SignInPage: () => <h1>Pantalla de ingreso</h1>,
}));

function session(role?: Role | null, loading = false) {
    vi.mocked(useAuth).mockReturnValue({
        user: role === undefined ? null : { uid: "u1", email: "ana@mail.com", displayName: "Ana", role },
        loading,
        signup: vi.fn(),
        signin: vi.fn(),
        signinWithGoogle: vi.fn(),
        signout: vi.fn(),
    });
}

const heading = (name: string) => screen.queryByRole("heading", { name });

beforeEach(() => session());

async function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <ThemeProvider>
                <AppRoutes />
            </ThemeProvider>
        </MemoryRouter>
    );
    // Las páginas se cargan bajo demanda.
    // Hay contenido cuando aparece un título o la verificación de sesión.
    await waitFor(() =>
        expect(screen.queryByRole("heading") ?? screen.queryByText("Verificando tu sesión...")).not.toBeNull()
    );
}

describe("AppRoutes", () => {
    it("muestra el catálogo al entrar en /", async () => {
        await renderAt("/");

        expect(heading("Catálogo")).toBeInTheDocument();
    });

    it("muestra el catálogo en /products", async () => {
        await renderAt("/products");

        expect(screen.getByRole("heading", { name: "Catálogo" })).toBeInTheDocument();
    });

    it("muestra la página 404 en una ruta inexistente", async () => {
        await renderAt("/no-existe");

        expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
    });
});

describe("rutas protegidas", () => {
    it.each(["/cart", "/checkout", "/orders", "/admin"])("AC-7: un visitante en %s va al ingreso", async (path) => {
        await renderAt(path);

        expect(heading("Pantalla de ingreso")).toBeInTheDocument();
    });

    it("AC-8: un customer en /admin vuelve al inicio", async () => {
        session("customer");
        await renderAt("/admin");

        expect(heading("Catálogo")).toBeInTheDocument();
    });

    it("deja entrar al admin", async () => {
        session("admin");
        await renderAt("/admin");

        expect(screen.getByRole("navigation", { name: "Administración" })).toBeInTheDocument();
        expect(screen.queryByRole("navigation", { name: "Principal" })).not.toBeInTheDocument();
    });

    it("AC-9: mientras carga el rol no redirige", async () => {
        session(undefined, true);
        await renderAt("/admin");

        expect(screen.getByText("Verificando tu sesión...")).toBeInTheDocument();
        expect(heading("Pantalla de ingreso")).not.toBeInTheDocument();
    });

    it("AC-10: sin rol válido no hay permisos", async () => {
        session(null);
        await renderAt("/orders");

        expect(heading("Catálogo")).toBeInTheDocument();
    });
});

describe("header", () => {
    it("AC-13: elegir una categoría filtra y lleva al catálogo", async () => {
        await renderAt("/no-existe");
        fireEvent.click(screen.getByRole("button", { name: "Deportes", hidden: true }));

        expect(setCategoryId).toHaveBeenCalledWith("deportes");
        expect(await screen.findByRole("heading", { name: "Catálogo" })).toBeInTheDocument();
    });

    it("AC-25: muestra la cantidad de unidades del carrito", async () => {
        await renderAt("/");

        expect(screen.getByRole("link", { name: "Carrito (3)" })).toBeInTheDocument();
    });

    it("AC-11: un visitante ve Ingresar y no ve el panel", async () => {
        await renderAt("/");

        expect(screen.getByRole("link", { name: "Ingresar" })).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Panel" })).not.toBeInTheDocument();
    });

    it("AC-11: un customer ve Salir y no ve el panel", async () => {
        session("customer");
        await renderAt("/");

        expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Panel" })).not.toBeInTheDocument();
    });

    it("AC-11: un admin ve el acceso al panel", async () => {
        session("admin");
        await renderAt("/");

        expect(screen.getByRole("link", { name: "Panel" })).toBeInTheDocument();
    });
});

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/auth/useAuth";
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

vi.mock("@/contexts/cart/useCart", () => ({ useCart: () => ({ totalItems: 3 }) }));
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

function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <AppRoutes />
        </MemoryRouter>
    );
}

describe("AppRoutes", () => {
    it("muestra el inicio en /", () => {
        renderAt("/");

        expect(heading("Patagonix Shop")).toBeInTheDocument();
    });

    it("muestra el catálogo en /products", () => {
        renderAt("/products");

        expect(screen.getByRole("heading", { name: "Catálogo" })).toBeInTheDocument();
    });

    it("muestra la página 404 en una ruta inexistente", () => {
        renderAt("/no-existe");

        expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
    });
});

describe("rutas protegidas", () => {
    it.each(["/cart", "/checkout", "/orders", "/admin"])("AC-7: un visitante en %s va al ingreso", (path) => {
        renderAt(path);

        expect(heading("Pantalla de ingreso")).toBeInTheDocument();
    });

    it("AC-8: un customer en /admin vuelve al inicio", () => {
        session("customer");
        renderAt("/admin");

        expect(heading("Patagonix Shop")).toBeInTheDocument();
    });

    it("deja entrar al admin", () => {
        session("admin");
        renderAt("/admin");

        expect(screen.getByRole("navigation", { name: "Administración" })).toBeInTheDocument();
        expect(screen.queryByRole("navigation", { name: "Principal" })).not.toBeInTheDocument();
    });

    it("AC-9: mientras carga el rol no redirige", () => {
        session(undefined, true);
        renderAt("/admin");

        expect(screen.getByText("Verificando tu sesión...")).toBeInTheDocument();
        expect(heading("Pantalla de ingreso")).not.toBeInTheDocument();
    });

    it("AC-10: sin rol válido no hay permisos", () => {
        session(null);
        renderAt("/orders");

        expect(heading("Patagonix Shop")).toBeInTheDocument();
    });
});

describe("header", () => {
    it("AC-25: muestra la cantidad de unidades del carrito", () => {
        renderAt("/");

        expect(screen.getByRole("link", { name: "Carrito (3)" })).toBeInTheDocument();
    });

    it("AC-11: un visitante ve Ingresar y no ve el panel", () => {
        renderAt("/");

        expect(screen.getByRole("link", { name: "Ingresar" })).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Panel" })).not.toBeInTheDocument();
    });

    it("AC-11: un customer ve Salir y no ve el panel", () => {
        session("customer");
        renderAt("/");

        expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Panel" })).not.toBeInTheDocument();
    });

    it("AC-11: un admin ve el acceso al panel", () => {
        session("admin");
        renderAt("/");

        expect(screen.getByRole("link", { name: "Panel" })).toBeInTheDocument();
    });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAuth } from "@/contexts/auth/useAuth";
import { SignInPage } from "@/pages/SignInPage";
import { SignUpPage } from "@/pages/SignUpPage";

vi.mock("@/contexts/auth/useAuth", () => ({ useAuth: vi.fn() }));

const auth = {
    user: null,
    loading: false,
    signup: vi.fn(),
    signin: vi.fn(),
    signinWithGoogle: vi.fn(),
    signout: vi.fn(),
};

beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(useAuth).mockReturnValue(auth);
});

function renderPage(page: React.ReactNode) {
    render(
        <MemoryRouter initialEntries={["/form"]}>
            <Routes>
                <Route path="/form" element={page} />
            </Routes>
        </MemoryRouter>
    );
}

describe("SignUpPage", () => {
    it("AC-2: si las contraseñas no coinciden no llama a Firebase", async () => {
        renderPage(<SignUpPage />);

        await userEvent.type(screen.getByLabelText("Nombre"), "Ana");
        await userEvent.type(screen.getByLabelText("Email"), "ana@mail.com");
        await userEvent.type(screen.getByLabelText("Contraseña"), "secreto1");
        await userEvent.type(screen.getByLabelText("Repetir contraseña"), "secreto2");
        await userEvent.click(screen.getByRole("button", { name: "Registrarme" }));

        expect(screen.getByRole("alert")).toHaveTextContent("Las contraseñas no coinciden.");
        expect(auth.signup).not.toHaveBeenCalled();
    });
});

describe("SignInPage", () => {
    it("AC-5: muestra el error en español, sin el código técnico", async () => {
        auth.signin.mockRejectedValue({ code: "auth/invalid-credential" });
        renderPage(<SignInPage />);

        await userEvent.type(screen.getByLabelText("Email"), "ana@mail.com");
        await userEvent.type(screen.getByLabelText("Contraseña"), "mala123");
        await userEvent.click(screen.getByRole("button", { name: "Ingresar" }));

        expect(await screen.findByRole("alert")).toHaveTextContent("El email o la contraseña no son correctos.");
        expect(screen.queryByText(/auth\//)).not.toBeInTheDocument();
    });
});

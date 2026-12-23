import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/contexts/auth/AuthProvider";
import { useAuth } from "@/contexts/auth/useAuth";
import * as authService from "@/services/auth.service";
import type { User } from "@/types/User";

vi.mock("@/services/auth.service", () => ({
    subscribeToAuth: vi.fn(),
    readProfile: vi.fn(),
    signUp: vi.fn(),
    signIn: vi.fn(),
    signInWithGoogle: vi.fn(),
    signOutUser: vi.fn(() => Promise.resolve()),
}));

const customer: User = { uid: "u1", email: "ana@mail.com", displayName: "Ana", role: "customer" };

type Listener = Parameters<typeof authService.subscribeToAuth>[0];
let emit: Listener;

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(authService.subscribeToAuth).mockImplementation((listener) => {
        emit = listener;
        return () => {};
    });
});

const renderAuth = () => renderHook(() => useAuth(), { wrapper: AuthProvider });

describe("useAuth", () => {
    it("lanza un error fuera de AuthProvider", () => {
        expect(() => renderHook(() => useAuth())).toThrow("useAuth debe utilizarse dentro de AuthProvider");
    });

    it("AC-4: restaura la sesión y recién entonces deja de cargar", async () => {
        vi.mocked(authService.readProfile).mockResolvedValue(customer);
        const { result } = renderAuth();
        expect(result.current.loading).toBe(true);

        act(() => void emit({ uid: "u1" } as never));

        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(result.current.user).toEqual(customer);
    });

    it("AC-10: si no se puede leer el perfil, no da rol", async () => {
        vi.mocked(authService.readProfile).mockRejectedValue(new Error("sin permisos"));
        const { result } = renderAuth();

        act(() => void emit({ uid: "u1" } as never));

        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(result.current.user?.role).toBeNull();
    });

    it("AC-1: al registrarse queda el usuario que devuelve el servicio", async () => {
        vi.mocked(authService.signUp).mockResolvedValue(customer);
        const { result } = renderAuth();

        await act(() => result.current.signUp("Ana", "ana@mail.com", "secreto1"));

        expect(authService.signUp).toHaveBeenCalledWith("Ana", "ana@mail.com", "secreto1");
        expect(result.current.user).toEqual(customer);
    });

    it("cierra la sesión a medias si falla el ingreso", async () => {
        vi.mocked(authService.signIn).mockRejectedValue(new Error("falló"));
        const { result } = renderAuth();

        await expect(act(() => result.current.signIn("ana@mail.com", "x"))).rejects.toThrow("falló");

        expect(authService.signOutUser).toHaveBeenCalled();
        expect(result.current.user).toBeNull();
    });
});

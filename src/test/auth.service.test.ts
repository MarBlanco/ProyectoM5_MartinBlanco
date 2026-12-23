import { getDoc, setDoc } from "firebase/firestore";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ensureProfile } from "@/services/auth.service";

vi.mock("@/config/firebase", () => ({ auth: {}, db: {} }));
vi.mock("firebase/firestore", () => ({
    doc: vi.fn(() => "ref"),
    getDoc: vi.fn(),
    setDoc: vi.fn(),
    serverTimestamp: () => "now",
}));

const firebaseUser = { uid: "u1", email: "ana@mail.com", displayName: "Ana" } as never;

const snapshot = (data?: object) => ({ exists: () => Boolean(data), data: () => data }) as never;

beforeEach(() => vi.clearAllMocks());

describe("ensureProfile", () => {
    it("AC-1: crea el documento como customer", async () => {
        vi.mocked(getDoc).mockResolvedValue(snapshot());

        const user = await ensureProfile(firebaseUser);

        expect(setDoc).toHaveBeenCalledWith("ref", {
            uid: "u1",
            email: "ana@mail.com",
            displayName: "Ana",
            role: "customer",
            createdAt: "now",
        });
        expect(user.role).toBe("customer");
    });

    it("AC-3: no sobrescribe un documento existente", async () => {
        vi.mocked(getDoc).mockResolvedValue(snapshot({ role: "admin", displayName: "Jefa" }));

        const user = await ensureProfile(firebaseUser);

        expect(setDoc).not.toHaveBeenCalled();
        expect(user).toMatchObject({ role: "admin", displayName: "Jefa" });
    });

    it("AC-10: un rol inválido queda sin permisos", async () => {
        vi.mocked(getDoc).mockResolvedValue(snapshot({ role: "superuser" }));

        const user = await ensureProfile(firebaseUser);

        expect(user.role).toBeNull();
    });
});

// @vitest-environment node
/// <reference types="node" />
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { beforeEach, describe, expect, it, vi } from "vitest";

import handler from "../../api/presign";

const verifyIdToken = vi.fn();
const getProfile = vi.fn();

vi.mock("firebase-admin/app", () => ({ cert: vi.fn(), getApps: () => [{}], initializeApp: vi.fn() }));
vi.mock("firebase-admin/auth", () => ({ getAuth: () => ({ verifyIdToken }) }));
vi.mock("firebase-admin/firestore", () => ({
    getFirestore: () => ({ collection: () => ({ doc: () => ({ get: getProfile }) }) }),
}));

const image = { filename: "Foto Ñandú.PNG", contentType: "image/png", size: 1000 };

async function call(body: unknown = image, { method = "POST", authorization = "Bearer t" } = {}) {
    const res = { status: vi.fn(), json: vi.fn() };
    res.status.mockReturnValue(res);

    await handler(
        { method, headers: { authorization }, body } as unknown as VercelRequest,
        res as unknown as VercelResponse
    );

    return { status: res.status.mock.calls[0][0] as number, body: res.json.mock.calls[0][0] };
}

beforeEach(() => {
    // Credenciales inventadas: firmar una URL no sale a la red.
    vi.stubEnv("AWS_ACCESS_KEY_ID", "AKIAFAKE");
    vi.stubEnv("AWS_SECRET_ACCESS_KEY", "fake");
    vi.stubEnv("AWS_REGION", "us-east-1");
    vi.stubEnv("S3_BUCKET", "bucket-test");
    verifyIdToken.mockReset().mockResolvedValue({ uid: "a1" });
    getProfile.mockReset().mockResolvedValue({ data: () => ({ role: "admin" }) });
});

describe("/api/presign", () => {
    it("solo acepta POST", async () => {
        expect((await call(image, { method: "GET" })).status).toBe(405);
    });

    it("AC-43: rechaza sin sesión o sin rol admin", async () => {
        expect((await call(image, { authorization: "" })).status).toBe(401);

        verifyIdToken.mockRejectedValueOnce(new Error("expired"));
        expect((await call()).status).toBe(401);

        getProfile.mockResolvedValue({ data: () => ({ role: "customer" }) });
        expect((await call()).status).toBe(403);
    });

    it("AC-43: rechaza datos faltantes, otros tipos y más de 5 MB", async () => {
        expect((await call({})).status).toBe(400);
        expect((await call({ ...image, contentType: "image/gif" })).status).toBe(400);
        expect((await call({ ...image, size: 5 * 1024 * 1024 + 1 })).status).toBe(400);
    });

    it("firma tipo y tamaño y limpia el nombre", async () => {
        const { status, body } = await call();
        const url = new URL(body.url);

        expect(status).toBe(200);
        expect(body.publicUrl).toMatch(
            /^https:\/\/bucket-test\.s3\.us-east-1\.amazonaws\.com\/products\/[\w-]+-foto-nandu\.png$/
        );
        expect(url.searchParams.get("X-Amz-Expires")).toBe("600");
        expect(url.searchParams.get("X-Amz-SignedHeaders")).toBe("content-length;content-type;host");
        expect(body.url).not.toContain("checksum");
    });
});

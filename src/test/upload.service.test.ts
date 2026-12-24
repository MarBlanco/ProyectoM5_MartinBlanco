import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";

import { uploadImage } from "@/services/upload.service";

import { server } from "./server";

vi.mock("@/config/firebase", () => ({
    auth: { currentUser: { getIdToken: async () => "id-token" } },
}));

const file = new File(["x"], "foto.png", { type: "image/png" });
const signed = () =>
    HttpResponse.json({ url: "https://s3.test/put", publicUrl: "https://s3.test/foto.png" });

describe("uploadImage", () => {
    it("AC-42: pide la URL firmada, sube a S3 y devuelve la pública", async () => {
        const seen: string[] = [];
        server.use(
            http.post("*/api/presign", async ({ request }) => {
                seen.push(request.headers.get("authorization") ?? "");
                expect(await request.json()).toEqual({
                    filename: "foto.png",
                    contentType: "image/png",
                    size: 1,
                });
                return signed();
            }),
            http.put("https://s3.test/put", ({ request }) => {
                seen.push(request.headers.get("content-type") ?? "");
                return new HttpResponse(null, { status: 200 });
            })
        );

        await expect(uploadImage(file)).resolves.toBe("https://s3.test/foto.png");
        expect(seen).toEqual(["Bearer id-token", "image/png"]);
    });

    it("falla si la función rechaza el pedido", async () => {
        server.use(http.post("*/api/presign", () => new HttpResponse(null, { status: 403 })));

        await expect(uploadImage(file)).rejects.toThrow("URL firmada");
    });

    it("falla si S3 rechaza el archivo", async () => {
        server.use(
            http.post("*/api/presign", signed),
            http.put("https://s3.test/put", () => new HttpResponse(null, { status: 403 }))
        );

        await expect(uploadImage(file)).rejects.toThrow("subir la imagen");
    });
});

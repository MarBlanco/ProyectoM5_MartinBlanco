import { afterAll, afterEach, beforeAll } from "vitest";
import "@testing-library/jest-dom/vitest";

import { server } from "./server";

beforeAll(() => server.listen());

// Cada test empieza sin carrito guardado y sin respuestas HTTP de otro test.
afterEach(() => {
    server.resetHandlers();
    if (typeof localStorage !== "undefined") localStorage.clear();
});

afterAll(() => server.close());

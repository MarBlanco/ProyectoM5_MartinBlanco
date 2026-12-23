import { afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";

// Cada test empieza sin carrito guardado.
afterEach(() => localStorage.clear());

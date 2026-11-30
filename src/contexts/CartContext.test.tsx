
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useCart } from "./CartContext";

describe("useCart", () => {
    it("debe lanzar un error si se utiliza fuera de CartProvider", () => {
        expect(() => {
            renderHook(() => useCart());
        }).toThrow(
            "useCart debe utilizarse dentro de CartProvider"
        );
    });
});

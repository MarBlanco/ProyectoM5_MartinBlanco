import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HomePage } from "@/pages/HomePage";

import { renderWithProviders } from "./renderWithProviders";

describe("smoke", () => {
    it("el entorno de tests corre", () => {
        renderWithProviders(<HomePage />);

        expect(screen.getByRole("link", { name: "Ver productos" })).toBeInTheDocument();
    });
});

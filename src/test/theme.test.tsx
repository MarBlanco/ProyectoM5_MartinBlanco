import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ThemeProvider } from "@/contexts/theme/ThemeProvider";
import { useTheme } from "@/contexts/theme/useTheme";

function Toggle() {
    const { theme, toggleTheme } = useTheme();

    return <button onClick={toggleTheme}>{theme}</button>;
}

const renderToggle = () =>
    render(
        <ThemeProvider>
            <Toggle />
        </ThemeProvider>
    );

afterEach(() => document.documentElement.classList.remove("dark"));

describe("ThemeContext", () => {
    it("lanza un error fuera de ThemeProvider", () => {
        expect(() => render(<Toggle />)).toThrow("useTheme debe utilizarse dentro de ThemeProvider");
    });

    it("AC-56: cambia entre claro y oscuro y recuerda la elección", () => {
        const { unmount } = renderToggle();

        fireEvent.click(screen.getByRole("button", { name: "light" }));
        expect(document.documentElement).toHaveClass("dark");
        expect(localStorage.getItem("theme")).toBe("dark");

        unmount();
        renderToggle();
        fireEvent.click(screen.getByRole("button", { name: "dark" }));
        expect(document.documentElement).not.toHaveClass("dark");
    });
});

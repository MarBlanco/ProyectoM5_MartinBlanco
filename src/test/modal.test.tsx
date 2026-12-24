import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Modal } from "@/components/ui/Modal";

describe("Modal", () => {
    it("RNF-03: toma el foco, se cierra con Escape y devuelve el foco", () => {
        const onClose = vi.fn();
        const view = (isOpen: boolean) => (
            <>
                <button>Abrir</button>
                <Modal isOpen={isOpen} onClose={onClose} title="Confirmar">
                    contenido
                </Modal>
            </>
        );
        const { rerender } = render(view(false));
        screen.getByRole("button", { name: "Abrir" }).focus();

        rerender(view(true));
        expect(screen.getByRole("dialog")).toHaveFocus();

        fireEvent.keyDown(screen.getByRole("dialog"), { "key": "Escape" });
        expect(onClose).toHaveBeenCalled();

        rerender(view(false));
        expect(screen.getByRole("button", { name: "Abrir" })).toHaveFocus();
    });
});

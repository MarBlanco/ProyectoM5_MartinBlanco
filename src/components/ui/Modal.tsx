import { useEffect, useId, useRef, type ReactNode } from "react";

import { Button } from "./Button";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
}

// Componente presentacional reutilizable: no sabe qué confirma, recibe el contenido por children.
export function Modal({ isOpen, onClose, title, children }: ModalProps) {
    const titleId = useId();
    const panelRef = useRef<HTMLDivElement>(null);

    // El foco entra al abrir y vuelve a donde estaba al cerrar.
    useEffect(() => {
        if (!isOpen) return;

        const previous = document.activeElement as HTMLElement | null;
        panelRef.current?.focus();

        return () => previous?.focus();
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
            onKeyDown={({ key: pressed }) => {
                if (pressed === "Escape") onClose();
            }}
        >
            <div
                ref={panelRef}
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-white p-4 dark:bg-gray-800"
                onClick={(event) => event.stopPropagation()}
            >
                {title && (
                    <h2 id={titleId} className="text-xl font-semibold">
                        {title}
                    </h2>
                )}
                {children}
                <Button color="info" size="sm" onClick={onClose}>
                    Cerrar
                </Button>
            </div>
        </div>
    );
}

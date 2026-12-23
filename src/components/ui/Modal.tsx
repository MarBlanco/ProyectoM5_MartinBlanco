import { useId, type ReactNode } from "react";

import { Button } from "./Button";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
    const titleId = useId();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-white p-4"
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

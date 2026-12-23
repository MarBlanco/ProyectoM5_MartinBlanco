import type { ReactNode } from "react";

import { Title } from "@/components/ui/Title";

interface EmptyStateProps {
    title: string;
    description?: string;
    // Acción o enlace para salir del estado vacío.
    children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-start gap-3 py-4">
            <Title size="h2">{title}</Title>
            {description && <p>{description}</p>}
            {children}
        </div>
    );
}

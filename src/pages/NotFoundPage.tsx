import { Link } from "react-router-dom";

import { Title } from "@/components/ui/Title";

export function NotFoundPage() {
    return (
        <main className="py-16 text-center">
            <Title>Página no encontrada</Title>
            <Link to="/" className="underline">
                Volver al inicio
            </Link>
        </main>
    );
}

import { Link } from "react-router-dom";

export function NotFoundPage() {
    return (
        <main className="py-16 text-center">
            <h1>Página no encontrada</h1>
            <Link to="/" className="underline">
                Volver al inicio
            </Link>
        </main>
    );
}

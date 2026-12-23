import { Link } from "react-router-dom";

import { Title } from "@/components/ui/Title";

export function HomePage() {
    return (
        <main className="flex flex-col items-start gap-4 py-8">
            <Title>Patagonix Shop</Title>
            <p>Deportes, accesorios y tecnología.</p>
            <Link to="/products" className="underline">
                Ver productos
            </Link>
        </main>
    );
}

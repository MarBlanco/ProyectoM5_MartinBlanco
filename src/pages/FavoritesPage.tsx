import { useEffect } from "react";
import { Link } from "react-router-dom";

import { ProductCard } from "@/components/commerce/ProductCard";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useFavorites } from "@/contexts/favorites/useFavorites";

export function FavoritesPage() {
    const { items, clearFavorites, refreshFavorites } = useFavorites();

    useEffect(() => {
        void refreshFavorites();
    }, [refreshFavorites]);

    if (items.length === 0) {
        return (
            <EmptyState title="No tenés favoritos.">
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </EmptyState>
        );
    }

    return (
        <main className="flex flex-col items-start gap-4">
            <Title>Favoritos</Title>

            <section className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                    <ProductCard key={product.id} product={product} layout="grid" />
                ))}
            </section>

            <Button color="danger" onClick={clearFavorites}>
                Vaciar favoritos
            </Button>
        </main>
    );
}

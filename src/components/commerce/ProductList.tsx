import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { ProductSkeletons } from "@/components/feedback/ProductSkeletons";
import { Button } from "@/components/ui/Button";
import { useProducts } from "@/contexts/products/useProducts";
import { ProductCard } from "./ProductCard";

// Contenedor: lee del contexto y decide qué estado mostrar.
export function ProductList() {
    const { products, isLoading, error, retryProducts, resetFilters } = useProducts();

    if (isLoading) return <ProductSkeletons />;
    if (error) return <ErrorState message={error} onRetry={retryProducts} />;

    if (products.length === 0) {
        return (
            <EmptyState title="No hay productos" description="Probá modificando la búsqueda o el filtro.">
                <Button onClick={resetFilters}>Limpiar búsqueda</Button>
            </EmptyState>
        );
    }

    return (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} layout="grid" />
            ))}
        </section>
    );
}


import { ProductGrid } from "../components/ProductGrid";
import { LoadingState } from "../components/ui/states/LoadingState";
import { EmptyState } from "../components/ui/states/EmptyState";
import { ErrorState } from "../components/ui/states/ErrorState";
import { useCart } from "../contexts/CartContext";
import { useProducts } from "../contexts/ProductsContext";

export function ProductsPage() {
    const { total, clearCart } = useCart();
    const { products, loading, error } = useProducts();

    return (
        <main>
            <header>
                <h1>Henry E-commerce</h1>
                <p>Catálogo de productos</p>
            </header>

            <section>
                <h2>Tu carrito</h2>
                <p>Total de unidades: {total}</p>

                <button
                    onClick={clearCart}
                    disabled={total === 0}
                >
                    Vaciar carrito
                </button>
            </section>

            {loading ? (
                <LoadingState />
            ) : error ? (
                <ErrorState message={error} />
            ) : products.length === 0 ? (
                <EmptyState
                    title="No hay productos disponibles"
                    description="Todavía no tenemos productos para mostrar."
                />
            ) : (
                <ProductGrid />
            )}
        </main>
    );
}


import { ProductGrid } from "../components/commerce/ProductGrid";
import { LoadingState } from "../components/feedback/LoadingState";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { useCart } from "../contexts/cart/CartContext";
import { useProducts } from "../contexts/products/ProductsContext";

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

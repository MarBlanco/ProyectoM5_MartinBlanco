
import { ProductGrid } from "../components/ProductGrid";
import { useCart } from "../contexts/CartContext";

export function ProductsPage() {
    const { total, clearCart } = useCart();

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

            <ProductGrid />
        </main>
    );
}

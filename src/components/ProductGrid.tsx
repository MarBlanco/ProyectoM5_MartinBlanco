
import { useProducts } from "../contexts/ProductsContext";
import { useCart } from "../contexts/CartContext";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
    const { products } = useProducts();
    const { addToCart } = useCart();

    return (
        <section className="product-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    layout="grid"
                    showPrice
                />
            ))}
        </section>
    );
}

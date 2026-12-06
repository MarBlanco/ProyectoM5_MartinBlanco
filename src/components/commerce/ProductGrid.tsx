
import { useProducts } from "../../contexts/products/ProductsContext";
import { useCart } from "../../contexts/cart/CartContext";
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

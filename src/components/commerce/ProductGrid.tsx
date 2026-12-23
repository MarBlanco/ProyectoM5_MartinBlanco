import { useProducts } from "../../contexts/products/useProducts";
import { useCart } from "../../contexts/cart/useCart";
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
                    onAddToCart={() => addToCart(product.id, product.stock)}
                    layout="grid"
                    showPrice
                />
            ))}
        </section>
    );
}
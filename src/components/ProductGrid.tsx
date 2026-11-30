
import { useProducts } from "../contexts/ProductsContext";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
    const { products } = useProducts();

    return (
        <section className="product-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </section>
    );
}

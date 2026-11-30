
import type { Product } from "../types/Product";
import { useCart } from "../contexts/CartContext";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart, items } = useCart();

    const cartItem = items.find(
        (item) => item.productId === product.id
    );

    const isOutOfStock = product.stock === 0;

    return (
        <article className="product-card">
            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <p>Precio: ${product.price.toLocaleString("es-AR")}</p>

            <p>Stock disponible: {product.stock}</p>

            <p>Calificación: {product.rating}/5</p>

            <p>En carrito: {cartItem?.quantity ?? 0}</p>

            <button
                onClick={() => addToCart(product.id)}
                disabled={isOutOfStock}
            >
                {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
            </button>
        </article>
    );
}

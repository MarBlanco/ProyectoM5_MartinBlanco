
import { Link } from "react-router-dom";

import "./ProductCard.css";
import type { Product } from "../../types/Product";

interface BaseProductCardProps {
    product: Product;
    onAddToCart: (productId: string) => void;
}

interface GridProductCardProps extends BaseProductCardProps {
    layout: "grid";
    showPrice?: boolean;
}

interface ListProductCardProps extends BaseProductCardProps {
    layout: "list";
    showDescription?: boolean;
}

type ProductCardProps =
    | GridProductCardProps
    | ListProductCardProps;

export function ProductCard(props: ProductCardProps) {
    const { product, onAddToCart, layout } = props;

    const isOutOfStock = product.stock === 0;

    const showPrice =
        layout === "grid" ? props.showPrice !== false : true;

    const showDescription =
        layout === "list" ? props.showDescription : true;

    return (
        <article className={`product-card product-card--${layout}`}>
            <h3>
                <Link to={`/products/${product.id}`} className="underline">
                    {product.name}
                </Link>
            </h3>

            {showDescription && <p>{product.description}</p>}

            {showPrice && (
                <p>
                    Precio: ${product.price.toLocaleString("es-AR")}
                </p>
            )}

            <p>Stock disponible: {product.stock}</p>

            <p>Calificación: {product.rating}/5</p>

            <button
                onClick={() => onAddToCart(product.id)}
                disabled={isOutOfStock}
            >
                {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
            </button>
        </article>
    );
}

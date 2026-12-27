import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useCart } from "@/contexts/cart/useCart";
import { useFavorites } from "@/contexts/favorites/useFavorites";
import type { Product } from "@/types/product.types";
import { formatPrice } from "@/utils/formatPrice";

interface BaseProductCardProps {
    product: Product;
}

interface GridProductCardProps extends BaseProductCardProps {
    layout: "grid";
    showPrice?: boolean;
}

interface ListProductCardProps extends BaseProductCardProps {
    layout: "list";
    showDescription?: boolean;
}

type ProductCardProps = GridProductCardProps | ListProductCardProps;

export function ProductCard(props: ProductCardProps) {
    const { product, layout } = props;
    const { items, addToCart } = useCart();
    const { items: favoriteItems, addFavorite, removeFavorite } = useFavorites();
    const [open, setOpen] = useState(false);

    const isOutOfStock = product.stock === 0;
    const inCart = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
    const showPrice = props.layout === "grid" ? props.showPrice !== false : true;
    const showDescription = props.layout === "list" ? props.showDescription : true;

    const isFavorite = favoriteItems.some((item) => item.id === product.id);
    const toggleFavorite = () => (isFavorite ? removeFavorite(product.id) : addFavorite(product));

    const confirm = () => {
        addToCart(product);
        setOpen(false);
    };

    return (
        <article
            className={`flex gap-2 rounded-lg border border-gray-200 bg-white p-4 ${
                layout === "grid" ? "flex-col items-start" : "w-full flex-col md:flex-row md:items-center md:gap-4"
            }`}
        >
            {product.imageUrl && (
                <img
                    src={product.imageUrl}
                    alt=""
                    loading="lazy"
                    className={`aspect-square rounded object-cover ${layout === "grid" ? "w-full" : "w-full md:w-32"}`}
                />
            )}
            <h3 className="font-semibold">
                <Link to={`/products/${product.id}`} className="underline">
                    {product.name}
                </Link>
            </h3>
            {showDescription && <p>{product.description}</p>}
            {showPrice && <p>Precio: {formatPrice(product.price)}</p>}
            <p>Stock disponible: {product.stock}</p>
            <p>Calificación: {product.rating}/5</p>

            <Button disabled={isOutOfStock || inCart >= product.stock} onClick={() => setOpen(true)}>
                {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
            </Button>

            <Button color="info" size="sm" onClick={toggleFavorite}>
                {isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            </Button>

            <Modal isOpen={open} onClose={() => setOpen(false)} title="Agregar al carrito">
                <p>¿Agregar {product.name} al carrito?</p>
                <Button onClick={confirm}>Confirmar</Button>
            </Modal>
        </article>
    );
}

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

// Tarjeta del catálogo (grilla o lista). Toma carrito y favoritos de sus contextos y bloquea agregar
// cuando no queda stock.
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
            className={`relative flex gap-2 rounded-lg ${product.imageUrl ? "" : "pt-16!"} border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 ${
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
            {showDescription && (
                <p className="line-clamp-2 text-gray-600 dark:text-gray-300">{product.description}</p>
            )}
            {showPrice && <p className="text-2xl font-bold">{formatPrice(product.price)}</p>}
            <p className="text-sm text-gray-500 dark:text-gray-400">Stock disponible: {product.stock}</p>

            {/* mt-auto alinea los botones de todas las tarjetas de la fila. */}
            <div className={`flex flex-col gap-2 ${layout === "grid" ? "mt-auto w-full pt-2" : "md:ml-auto"}`}>
                <Button disabled={isOutOfStock || inCart >= product.stock} onClick={() => setOpen(true)}>
                    {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
                </Button>
            </div>

            {/* El corazón va en la esquina; el nombre accesible lo da aria-label. */}
            <button
                type="button"
                aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
                title={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
                className={`absolute right-6 top-6 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl shadow dark:bg-gray-900/90 ${
                    isFavorite ? "text-red-600" : "text-gray-600 dark:text-gray-300"
                }`}
                onClick={toggleFavorite}
            >
                <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
            </button>

            <Modal isOpen={open} onClose={() => setOpen(false)} title="Agregar al carrito">
                <p>¿Agregar {product.name} al carrito?</p>
                <Button onClick={confirm}>Confirmar</Button>
            </Modal>
        </article>
    );
}

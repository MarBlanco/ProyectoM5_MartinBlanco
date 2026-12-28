import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useCart } from "@/contexts/cart/useCart";
import { getProductById } from "@/services/products.service";
import type { Product } from "@/types/product.types";
import { formatPrice } from "@/utils/formatPrice";

interface LoadResult {
    requestId: string;
    product: Product | null;
    failed: boolean;
}

export function ProductDetailPage() {
    // useParams lee el id de la URL (/products/:id). La pantalla maneja cargando, error y no encontrado.
    const { id = "" } = useParams();
    const { items, addToCart } = useCart();
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState<LoadResult | null>(null);

    // Cambia con el id o al reintentar: mientras no coincida, se está cargando.
    const requestId = `${id}:${attempt}`;

    useEffect(() => {
        let cancelled = false;

        getProductById(id)
            .then((product) => {
                if (!cancelled) setResult({ requestId, product, failed: false });
            })
            .catch((error: unknown) => {
                console.error("Error al consultar el producto:", error);
                if (!cancelled) setResult({ requestId, product: null, failed: true });
            });

        return () => {
            cancelled = true;
        };
    }, [id, requestId]);

    if (result?.requestId !== requestId) return <LoadingState message="Cargando producto..." />;

    if (result.failed) {
        return (
            <ErrorState
                message="Error al consultar el producto."
                onRetry={() => setAttempt((current) => current + 1)}
            />
        );
    }

    const { product } = result;

    if (!product) {
        return (
            <EmptyState title="Producto no encontrado">
                <Link to="/products" className="underline">
                    Volver al catálogo
                </Link>
            </EmptyState>
        );
    }

    const isOutOfStock = product.stock === 0;
    const inCart = items.find((item) => item.product.id === product.id)?.quantity ?? 0;

    return (
        <main className="flex flex-col gap-4">
            <Link to="/products" className="underline">
                Volver al catálogo
            </Link>

            <article className="grid gap-6 md:grid-cols-2">
                {product.imageUrl && (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="aspect-square w-full rounded-lg object-cover"
                    />
                )}

                <div className="flex flex-col items-start gap-3">
                    <Title>{product.name}</Title>
                    <p>{product.description}</p>
                    <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
                    <p>Stock disponible: {product.stock}</p>

                    <Button disabled={isOutOfStock || inCart >= product.stock} onClick={() => addToCart(product)}>
                        {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
                    </Button>

                    <p aria-live="polite">{inCart > 0 && `En tu carrito: ${inCart}`}</p>
                </div>
            </article>
        </main>
    );
}

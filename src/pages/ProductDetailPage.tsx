import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { useCart } from "@/contexts/cart/useCart";
import { ProductsService } from "@/services/products.service";
import type { Product } from "@/types/Product";

interface LoadResult {
    requestId: string;
    product: Product | null;
    failed: boolean;
}

export function ProductDetailPage() {
    const { productId = "" } = useParams();
    const { items, addToCart } = useCart();
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState<LoadResult | null>(null);

    // Cambia con el id o al reintentar: mientras no coincida, se está cargando.
    const requestId = `${productId}:${attempt}`;

    useEffect(() => {
        let active = true;

        ProductsService.getProduct(productId)
            .then((product) => {
                if (active) setResult({ requestId, product, failed: false });
            })
            .catch((error: unknown) => {
                console.error("Error al cargar el producto:", error);
                if (active) setResult({ requestId, product: null, failed: true });
            });

        return () => {
            active = false;
        };
    }, [productId, requestId]);

    if (result?.requestId !== requestId) {
        return <LoadingState message="Cargando producto..." />;
    }

    if (result.failed) {
        return (
            <ErrorState
                message="No se pudo cargar el producto."
                onRetry={() => setAttempt((current) => current + 1)}
            />
        );
    }

    const { product } = result;

    if (!product) {
        return (
            <main className="flex flex-col items-start gap-3">
                <h1>Producto no encontrado</h1>
                <Link to="/products" className="underline">
                    Volver al catálogo
                </Link>
            </main>
        );
    }

    const isOutOfStock = product.stock === 0;
    const inCart = items.find((item) => item.productId === product.id)?.quantity ?? 0;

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
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>
                    <p className="text-2xl font-bold">
                        ${product.price.toLocaleString("es-AR")}
                    </p>
                    <p>Stock disponible: {product.stock}</p>

                    <button
                        type="button"
                        onClick={() => addToCart(product.id, product.stock)}
                        disabled={isOutOfStock || inCart >= product.stock}
                    >
                        {isOutOfStock ? "Sin stock" : "Agregar al carrito"}
                    </button>

                    <p aria-live="polite">
                        {inCart > 0 && `En tu carrito: ${inCart}`}
                    </p>
                </div>
            </article>
        </main>
    );
}

import { Link } from "react-router-dom";

import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { useCart } from "@/contexts/cart/useCart";
import { useCartProducts } from "@/hooks/useCartProducts";
import { formatPrice } from "@/utils/formatPrice";

export function CartPage() {
    const { items, updateQuantity, removeFromCart, clearCart } = useCart();
    const { lines, total, loading, failed, retry } = useCartProducts(items);

    if (items.length === 0) {
        return (
            <main className="flex flex-col items-start gap-3">
                <h1>Carrito</h1>
                <p>Tu carrito está vacío.</p>
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </main>
        );
    }

    if (failed) return <ErrorState message="No se pudo cargar el carrito." onRetry={retry} />;
    if (loading) return <LoadingState message="Cargando carrito..." />;

    const canCheckout = lines.every(
        ({ item, product }) => product && item.quantity <= product.stock
    );

    return (
        <main className="flex flex-col gap-4">
            <h1>Carrito</h1>

            <ul className="divide-y divide-gray-200">
                {lines.map(({ item, product }) => {
                    const name = product?.name ?? "Producto no disponible";

                    return (
                        <li key={item.productId} className="flex flex-wrap items-center gap-3 py-3">
                            {product?.imageUrl && (
                                <img src={product.imageUrl} alt="" className="size-16 rounded object-cover" />
                            )}

                            <div className="min-w-40 flex-1">
                                <h2>{name}</h2>
                                {product && <p>{formatPrice(product.price)} c/u</p>}
                                {product && item.quantity > product.stock && (
                                    <p role="alert">Quedan {product.stock} en stock.</p>
                                )}
                            </div>

                            {product && (
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        aria-label={`Restar una unidad de ${name}`}
                                        onClick={() =>
                                            updateQuantity(item.productId, item.quantity - 1, product.stock)
                                        }
                                    >
                                        −
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button
                                        type="button"
                                        aria-label={`Sumar una unidad de ${name}`}
                                        disabled={item.quantity >= product.stock}
                                        onClick={() =>
                                            updateQuantity(item.productId, item.quantity + 1, product.stock)
                                        }
                                    >
                                        +
                                    </button>
                                </div>
                            )}

                            <button
                                type="button"
                                aria-label={`Quitar ${name}`}
                                onClick={() => removeFromCart(item.productId)}
                            >
                                Quitar
                            </button>
                        </li>
                    );
                })}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(total)}</p>

            <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={clearCart}>
                    Vaciar carrito
                </button>
                {canCheckout ? (
                    <Link to="/checkout" className="underline">
                        Continuar compra
                    </Link>
                ) : (
                    <p>Ajustá las cantidades para continuar.</p>
                )}
            </div>
        </main>
    );
}

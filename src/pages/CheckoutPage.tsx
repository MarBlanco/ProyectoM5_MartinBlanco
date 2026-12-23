import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { useCart } from "@/contexts/cart/useCart";
import { useOrders } from "@/contexts/orders/useOrders";
import { useCartProducts } from "@/hooks/useCartProducts";
import { StockError } from "@/services/orders.service";
import { formatPrice } from "@/utils/formatPrice";

export function CheckoutPage() {
    const { items, clearCart } = useCart();
    const { placing, placeOrder } = useOrders();
    const { lines, total, loading, failed, retry } = useCartProducts(items);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <main className="flex flex-col items-start gap-3">
                <h1>Confirmar compra</h1>
                <p>No hay productos para comprar.</p>
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </main>
        );
    }

    if (failed) return <ErrorState message="No se pudo cargar tu compra." onRetry={retry} />;
    if (loading) return <LoadingState message="Cargando tu compra..." />;

    const confirm = async () => {
        setError(null);

        try {
            const orderId = await placeOrder(items);
            if (!orderId) return;

            navigate(`/checkout/success/${orderId}`, { replace: true });
            clearCart();
        } catch (cause) {
            console.error("Error al crear la orden:", cause);
            setError(
                cause instanceof StockError
                    ? cause.message
                    : "No se pudo completar la compra. Tu carrito sigue guardado."
            );
        }
    };

    return (
        <main className="flex flex-col items-start gap-4">
            <h1>Confirmar compra</h1>

            <ul className="w-full divide-y divide-gray-200">
                {lines.map(({ item, product }) => (
                    <li key={item.productId} className="flex justify-between gap-3 py-2">
                        <span>
                            {item.quantity} × {product?.name ?? "Producto no disponible"}
                        </span>
                        <span>{formatPrice((product?.price ?? 0) * item.quantity)}</span>
                    </li>
                ))}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(total)}</p>
            <p>El pago es simulado: no se cobra nada.</p>

            {error && <p role="alert">{error}</p>}

            <button type="button" disabled={placing} onClick={() => void confirm()}>
                {placing ? "Procesando..." : "Confirmar compra"}
            </button>
            <Link to="/cart" className="underline">
                Volver al carrito
            </Link>
        </main>
    );
}

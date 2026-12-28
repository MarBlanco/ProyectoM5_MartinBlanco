import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { EmptyState } from "@/components/feedback/EmptyState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useCart } from "@/contexts/cart/useCart";
import { useOrders } from "@/contexts/orders/useOrders";
import { useProducts } from "@/contexts/products/useProducts";
import { formatPrice } from "@/utils/formatPrice";

export function CheckoutPage() {
    const { items, isLoading, totalPrice, clearCart } = useCart();
    const { createOrder, isSubmitting, error, clearError } = useOrders();
    const { retryProducts } = useProducts();
    const navigate = useNavigate();

    // Un error viejo no se muestra al volver a entrar.
    useEffect(() => clearError, [clearError]);

    if (isLoading) return <LoadingState />;

    if (items.length === 0) {
        return (
            <EmptyState title="No hay productos para comprar.">
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </EmptyState>
        );
    }

    // Confirmar compra: crea la orden y solo si salió bien navega y vacía el carrito.
    const confirm = async () => {
        const orderId = await createOrder(items);
        if (!orderId) return;

        navigate(`/checkout/success/${orderId}`, { replace: true });
        clearCart();
        // El stock cambió: el catálogo se vuelve a consultar.
        retryProducts();
    };

    return (
        <main className="flex flex-col items-start gap-4">
            <Title>Confirmar compra</Title>

            <ul className="w-full divide-y divide-gray-200">
                {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex justify-between gap-3 py-2">
                        <span>
                            {quantity} × {product.name}
                        </span>
                        <span>{formatPrice(product.price * quantity)}</span>
                    </li>
                ))}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(totalPrice)}</p>
            <p>El pago es simulado: no se cobra nada.</p>

            {error && <p role="alert">{error}</p>}

            <Button disabled={isSubmitting} onClick={() => void confirm()}>
                {isSubmitting ? "Procesando..." : "Confirmar compra"}
            </Button>
            <Link to="/cart" className="underline">
                Volver al carrito
            </Link>
        </main>
    );
}

import { useEffect } from "react";
import { Link } from "react-router-dom";

import { CartItemRow } from "@/components/commerce/CartItemRow";
import { EmptyState } from "@/components/feedback/EmptyState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useCart } from "@/contexts/cart/useCart";
import { formatPrice } from "@/utils/formatPrice";

export function CartPage() {
    const { items, isLoading, totalPrice, addToCart, decrementQuantity, removeFromCart, clearCart, refreshCart } = useCart();

    useEffect(() => {
        void refreshCart();
    }, [refreshCart]);

    if (isLoading) return <LoadingState />;

    if (items.length === 0) {
        return (
            <EmptyState title="Tu carrito está vacío.">
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </EmptyState>
        );
    }

    const canCheckout = items.every((item) => item.quantity <= item.product.stock);

    return (
        <main className="flex flex-col gap-4">
            <Title>Carrito</Title>

            <ul className="divide-y divide-gray-200">
                {items.map((item) => (
                    <CartItemRow
                        key={item.product.id}
                        item={item}
                        onAdd={() => addToCart(item.product)}
                        onDecrement={() => decrementQuantity(item.product.id)}
                        onRemove={() => removeFromCart(item.product.id)}
                    />
                ))}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(totalPrice)}</p>

            <div className="flex flex-wrap items-center gap-3">
                <Button color="danger" onClick={clearCart}>
                    Vaciar carrito
                </Button>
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

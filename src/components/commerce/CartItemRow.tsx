import { Button } from "@/components/ui/Button";
import type { CartItem } from "@/types/cartItem.types";
import { formatPrice } from "@/utils/formatPrice";

interface CartItemRowProps {
    item: CartItem;
    onAdd: () => void;
    onDecrement: () => void;
    onRemove: () => void;
}

// Presentacional: muestra lo que recibe.
export function CartItemRow({ item, onAdd, onDecrement, onRemove }: CartItemRowProps) {
    const { product, quantity } = item;

    return (
        <li className="flex flex-wrap items-center gap-3 py-3">
            {product.imageUrl && (
                <img src={product.imageUrl} alt="" className="size-16 rounded object-cover" />
            )}

            <div className="min-w-40 flex-1">
                <h2 className="font-semibold">{product.name}</h2>
                <p>{formatPrice(product.price)} c/u</p>
                {quantity > product.stock && <p role="alert">Quedan {product.stock} en stock.</p>}
            </div>

            <div className="flex items-center gap-2">
                <Button size="sm" aria-label={`Restar una unidad de ${product.name}`} onClick={onDecrement}>
                    −
                </Button>
                <span>{quantity}</span>
                <Button
                    size="sm"
                    aria-label={`Sumar una unidad de ${product.name}`}
                    disabled={quantity >= product.stock}
                    onClick={onAdd}
                >
                    +
                </Button>
            </div>

            <Button color="danger" size="sm" aria-label={`Quitar ${product.name}`} onClick={onRemove}>
                Quitar
            </Button>
        </li>
    );
}

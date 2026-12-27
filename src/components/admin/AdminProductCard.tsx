import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import type { Product } from "@/types/product.types";
import { formatPrice } from "@/utils/formatPrice";

interface AdminProductCardProps {
    product: Product;
    isDeleting: boolean;
    onDelete: () => void;
}

// Presentacional: una fila de la tabla.
export function AdminProductCard({ product, isDeleting, onDelete }: AdminProductCardProps) {
    return (
        <tr className="border-b border-gray-200 dark:border-gray-700">
            <td className="py-2 pr-3">
                {product.imageUrl && (
                    <img src={product.imageUrl} alt="" className="size-12 rounded object-cover" />
                )}
            </td>
            <td className="py-2 pr-3">{product.name}</td>
            <td className="py-2 pr-3">{formatPrice(product.price)}</td>
            <td className="py-2 pr-3">{product.stock}</td>
            <td className="py-2">
                <div className="flex flex-wrap items-center gap-3">
                    <Link to={`/admin/products/${product.id}/edit`} className="underline">
                        Editar
                    </Link>
                    <Button
                        color="danger"
                        size="sm"
                        aria-label={`Eliminar ${product.name}`}
                        disabled={isDeleting}
                        onClick={onDelete}
                    >
                        {isDeleting ? "Eliminando..." : "Eliminar"}
                    </Button>
                </div>
            </td>
        </tr>
    );
}

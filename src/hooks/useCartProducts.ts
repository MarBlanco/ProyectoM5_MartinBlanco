import { useEffect, useState } from "react";

import { ProductsService } from "@/services/products.service";
import type { CartItem } from "@/types/CartItem";
import type { Product } from "@/types/Product";

export interface CartLine {
    item: CartItem;
    // null: el producto ya no existe.
    product: Product | null;
}

// Trae los datos actuales de cada producto del carrito (precio, stock, imagen).
export function useCartProducts(items: CartItem[]) {
    const [products, setProducts] = useState<Record<string, Product | null>>({});
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    const missing = items
        .map((item) => item.productId)
        .filter((productId) => !(productId in products))
        .join(",");

    useEffect(() => {
        if (!missing) return;

        let active = true;
        const ids = missing.split(",");

        Promise.all(ids.map((productId) => ProductsService.getProduct(productId)))
            .then((found) => {
                if (!active) return;
                setProducts((current) => ({
                    ...current,
                    ...Object.fromEntries(ids.map((id, index) => [id, found[index]])),
                }));
            })
            .catch((error: unknown) => {
                console.error("Error al cargar los productos del carrito:", error);
                if (active) setFailed(true);
            });

        return () => {
            active = false;
        };
    }, [missing, attempt]);

    const lines: CartLine[] = items
        .filter((item) => item.productId in products)
        .map((item) => ({ item, product: products[item.productId] }));

    return {
        lines,
        total: lines.reduce((sum, { item, product }) => sum + (product?.price ?? 0) * item.quantity, 0),
        loading: missing !== "" && !failed,
        failed,
        retry: () => {
            setFailed(false);
            setAttempt((current) => current + 1);
        },
    };
}

import { getProductById } from "@/services/products.service";
import type { Product } from "@/types/product.types";

/** Datos actuales por id: null si el producto ya no existe. Si la consulta falla, el id no aparece. */
export type LatestProducts = Map<string, Product | null>;

export async function fetchLatestProducts(ids: string[]): Promise<LatestProducts> {
    const latest: LatestProducts = new Map();

    await Promise.all(
        ids.map(async (id) => {
            try {
                const product = await getProductById(id);
                if (product !== undefined) latest.set(id, product);
            } catch (error) {
                console.error("Error al actualizar el producto:", error);
            }
        })
    );

    return latest;
}

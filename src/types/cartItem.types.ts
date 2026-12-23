import type { Product } from "./product.types";

export interface CartItem {
    product: Product;
    quantity: number;
}

// Lo que se guarda en la nube: solo el id, para leer precio y stock frescos.
export interface CartItemRef {
    productId: string;
    quantity: number;
}

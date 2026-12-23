import type { AuthUser } from "@/types/auth.types";
import type { CartItem } from "@/types/cartItem.types";
import type { Product } from "@/types/product.types";

export const customer: AuthUser = { uid: "u1", email: "ana@mail.com", displayName: "Ana", role: "customer" };
export const admin: AuthUser = { uid: "a1", email: "admin@mail.com", displayName: "Admin", role: "admin" };

export function makeProduct(number: number, overrides: Partial<Product> = {}): Product {
    return {
        id: `p${number}`,
        name: `Producto ${number}`,
        nameLower: `producto ${number}`,
        description: `Descripción ${number}`,
        price: 1000,
        stock: 5,
        category: "Deportes",
        categoryId: "deportes",
        rating: 4,
        imageUrl: "",
        ...overrides,
    };
}

export const makeCartItem = (number: number, quantity = 1): CartItem => ({
    product: makeProduct(number),
    quantity,
});

import type { Product } from "@/types/Product";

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

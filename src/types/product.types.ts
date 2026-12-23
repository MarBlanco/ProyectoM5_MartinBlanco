export type CategoryId = "deportes" | "accesorios" | "tecnologia";

export interface Product {
    id: string;
    name: string;
    nameLower: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    categoryId: CategoryId;
    rating: number;
    imageUrl: string;
}

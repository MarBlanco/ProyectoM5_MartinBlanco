import type { CategoryId } from "@/types/product.types";

// Lo que se escribe en el formulario: los números llegan como texto.
export interface ProductFormValues {
    name: string;
    description: string;
    price: string;
    stock: string;
    categoryId: CategoryId | "";
}

export type ProductFormErrors = Partial<Record<keyof ProductFormValues, string>>;

export function validateProduct(values: ProductFormValues): ProductFormErrors {
    const errors: ProductFormErrors = {};
    const stock = Number(values.stock);

    if (!values.name.trim()) errors.name = "El nombre es obligatorio.";
    if (!(Number(values.price) > 0)) errors.price = "El precio tiene que ser mayor a 0.";
    if (values.stock === "" || !Number.isInteger(stock) || stock < 0) {
        errors.stock = "El stock tiene que ser un entero de 0 o más.";
    }
    if (!values.categoryId) errors.categoryId = "Elegí una categoría.";

    return errors;
}

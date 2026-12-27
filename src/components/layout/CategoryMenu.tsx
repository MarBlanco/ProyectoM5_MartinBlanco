import type { FocusEvent, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useProducts } from "@/contexts/products/useProducts";
import { categories } from "@/utils/categories";

const options = [["", "Todas"], ...Object.entries(categories)];

// Segunda entrada al mismo filtro del catálogo: el estado sigue en ProductsProvider.
export function CategoryMenu() {
    const { categoryId, setCategoryId } = useProducts();
    const navigate = useNavigate();

    const choose = (value: string) => (event: MouseEvent<HTMLButtonElement>) => {
        event.currentTarget.closest("details")?.removeAttribute("open");
        setCategoryId(value);
        void navigate("/products");
    };

    // Se cierra cuando el foco sale del menú.
    const closeOnLeave = (event: FocusEvent<HTMLDetailsElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    };

    return (
        <details className="relative" onBlur={closeOnLeave}>
            <summary className="cursor-pointer py-1 hover:underline">Categorías</summary>
            <ul className="absolute left-0 z-10 min-w-40 rounded border border-gray-200 bg-white py-1 shadow dark:border-gray-700 dark:bg-gray-800">
                {options.map(([value, label]) => (
                    <li key={value}>
                        <button
                            type="button"
                            aria-current={value === categoryId ? "true" : undefined}
                            className="w-full px-3 py-1 text-left hover:bg-gray-100 aria-[current]:font-semibold dark:hover:bg-gray-700"
                            onClick={choose(value)}
                        >
                            {label}
                        </button>
                    </li>
                ))}
            </ul>
        </details>
    );
}

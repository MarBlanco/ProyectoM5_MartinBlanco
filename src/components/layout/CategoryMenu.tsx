import type { FocusEvent, MouseEvent, PointerEvent } from "react";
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

    // Con mouse se abre al pasar por arriba; en pantallas táctiles, al tocar.
    const openOnHover = (open: boolean) => (event: PointerEvent<HTMLDetailsElement>) => {
        if (event.pointerType === "mouse") event.currentTarget.open = open;
    };

    // Con mouse ya está abierto: que el clic no lo cierre. El teclado sigue igual.
    const keepOpenOnClick = (event: MouseEvent<HTMLElement>) => {
        if (event.detail > 0 && window.matchMedia?.("(hover: hover)").matches) event.preventDefault();
    };

    return (
        <details
            className="group relative"
            onBlur={closeOnLeave}
            onPointerEnter={openOnHover(true)}
            onPointerLeave={openOnHover(false)}
        >
            <summary
                className="flex cursor-pointer list-none items-center gap-2 py-1 [&::-webkit-details-marker]:hidden"
                onClick={keepOpenOnClick}
            >
                Categorías
                <span
                    aria-hidden="true"
                    className="size-1.5 -translate-y-0.5 rotate-45 border-b border-r border-gray-400 group-open:translate-y-0.5 group-open:rotate-225"
                />
            </summary>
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

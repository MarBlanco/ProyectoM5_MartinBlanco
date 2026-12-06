/* eslint-disable react-refresh/only-export-components */ // Desactiva esta regla ESLint en este archivo.

import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { Product } from "../../types/Product";

// Define los datos que compartirá el contexto.
interface ProductsContextType {
    products: Product[];
    loading: boolean;
    error: string | null;
}

// Productos iniciales simulados.
const initialProducts: Product[] = [
    {
        id: "p1",
        name: "Zapatillas Runner Pro",
        description: "Zapatillas deportivas para running.",
        price: 85000,
        stock: 15,
        category: "Deportes",
        rating: 4.8,
        imageUrl: "/images/runner-pro.jpg",
    },
    {
        id: "p2",
        name: "Mochila Ergonómica",
        description: "Mochila cómoda para uso diario.",
        price: 45000,
        stock: 20,
        category: "Accesorios",
        rating: 4.5,
        imageUrl: "/images/mochila.jpg",
    },
    {
        id: "p3",
        name: "Auriculares ANC",
        description: "Auriculares con cancelación de ruido.",
        price: 120000,
        stock: 8,
        category: "Tecnología",
        rating: 4.9,
        imageUrl: "/images/auriculares.jpg",
    },
];

// Crea el contexto. undefined indica que todavía no tiene Provider.
const ProductsContext = createContext<
    ProductsContextType | undefined
>(undefined);

// Define las propiedades del Provider.
interface ProductsProviderProps {
    children: ReactNode;
}

// Provee los productos a los componentes hijos.
export function ProductsProvider({
    children,
}: ProductsProviderProps) {
    const [products] = useState<Product[]>(initialProducts); // Guarda los productos en el estado de React.

    const loading = false; // Simula que la carga terminó.
    const error = null; // Indica que no hay errores.

    return (
        <ProductsContext.Provider
            value={{ products, loading, error }} // Comparte los datos con los componentes consumidores.
        >
            {children}
        </ProductsContext.Provider>
    );
}

// Hook personalizado para acceder al contexto.
export function useProducts() {
    const context = useContext(ProductsContext); // Obtiene los datos compartidos.

    if (context === undefined) {
        throw new Error(
            "useProducts debe utilizarse dentro de ProductsProvider"
        ); // Evita utilizar el contexto fuera del Provider.
    }

    return context; // Devuelve los productos y sus estados.
}

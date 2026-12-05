
/** eslint-disable react-refresh/only-export-components */
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { Product } from "../types/Product";

// Información que comparte el contexto.
interface ProductsContextType {
    products: Product[];
    loading: boolean;
    error: string | null;
}

// Productos iniciales.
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

const ProductsContext = createContext<
    ProductsContextType | undefined
>(undefined);

interface ProductsProviderProps {
    children: ReactNode;
}

export function ProductsProvider({
    children,
}: ProductsProviderProps) {
    const [products] = useState<Product[]>(initialProducts);

    const loading = false;
    const error = null;

    return (
        <ProductsContext.Provider
            value={{ products, loading, error }}
        >
            {children}
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductsContext);

    if (context === undefined) {
        throw new Error(
            "useProducts debe utilizarse dentro de ProductsProvider"
        );
    }

    return context;
}

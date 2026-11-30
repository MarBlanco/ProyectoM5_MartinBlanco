
/* eslint-disable react-refresh/only-export-components */
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { Product } from "../types/Product";

// 1. Definimos qué información compartirá el contexto.
interface ProductsContextType {
    products: Product[];
}

// 2. Creamos los productos iniciales.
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

// 3. Creamos el contexto.
const ProductsContext = createContext<
    ProductsContextType | undefined
>(undefined);

// 4. Definimos las props del Provider.
interface ProductsProviderProps {
    children: ReactNode;
}

// 5. Creamos el Provider.
export function ProductsProvider({
    children,
}: ProductsProviderProps) {
    const [products] = useState<Product[]>(initialProducts);

    return (
        <ProductsContext.Provider value={{ products }}>
            {children}
        </ProductsContext.Provider>
    );
}

// 6. Creamos el Custom Hook con Guard.
export function useProducts() {
    const context = useContext(ProductsContext);

    if (context === undefined) {
        throw new Error(
            "useProducts debe utilizarse dentro de ProductsProvider"
        );
    }

    return context;
}

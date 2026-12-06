
import type { ReactNode } from "react";

import { AuthProvider } from "./contexts/auth/AuthContext";
import { ProductsProvider } from "./contexts/products/ProductsContext";
import { CartProvider } from "./contexts/cart/CartContext";

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({
    children,
}: AppProvidersProps) {
    return (
        <AuthProvider>
            <ProductsProvider>
                <CartProvider>
                    {children}
                </CartProvider>
            </ProductsProvider>
        </AuthProvider>
    );
}

import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./auth/AuthProvider";
import { CartProvider } from "./cart/CartProvider";
import { ProductsProvider } from "./products/ProductsProvider";

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ProductsProvider>
                    <CartProvider>{children}</CartProvider>
                </ProductsProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

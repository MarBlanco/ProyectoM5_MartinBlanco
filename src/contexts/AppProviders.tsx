import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./auth/AuthProvider";
import { CartProvider } from "./cart/CartProvider";
import { FavoritesProvider } from "./favorites/FavoritesProvider";
import { OrdersProvider } from "./orders/OrdersProvider";
import { ProductsProvider } from "./products/ProductsProvider";
import { ThemeProvider } from "./theme/ThemeProvider";

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <AuthProvider>
                    <ProductsProvider>
                        <FavoritesProvider>
                            <CartProvider>
                                <OrdersProvider>{children}</OrdersProvider>
                            </CartProvider>
                        </FavoritesProvider>
                    </ProductsProvider>
                </AuthProvider>
            </BrowserRouter>
        </ThemeProvider>
    );
}

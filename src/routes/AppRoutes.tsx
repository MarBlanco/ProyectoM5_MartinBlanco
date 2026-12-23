import { Route, Routes } from "react-router-dom";

import { MainLayout } from "@/components/layout/MainLayout";
import { CartPage } from "@/pages/CartPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OrderDetailPage } from "@/pages/OrderDetailPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { OrderSuccessPage } from "@/pages/OrderSuccessPage";
import { PendingPage } from "@/pages/PendingPage";
import { PlaygroundPage } from "@/pages/PlaygroundPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { SignInPage } from "@/pages/SignInPage";
import { SignUpPage } from "@/pages/SignUpPage";

import { ProtectedAdminRoute } from "./ProtectedAdminRoute";
import { ProtectedUserRoute } from "./ProtectedUserRoute";

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:id" element={<ProductDetailPage />} />
                <Route path="signin" element={<SignInPage />} />
                <Route path="signup" element={<SignUpPage />} />
                <Route element={<ProtectedUserRoute />}>
                    <Route path="cart" element={<CartPage />} />
                    <Route path="checkout" element={<CheckoutPage />} />
                    <Route path="checkout/success/:orderId" element={<OrderSuccessPage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="orders/:orderId" element={<OrderDetailPage />} />
                </Route>
                <Route element={<ProtectedAdminRoute />}>
                    <Route path="admin" element={<PendingPage title="Panel de administración" />} />
                </Route>
                {/* El playground solo existe en desarrollo. */}
                {import.meta.env.DEV && (
                    <Route path="playground" element={<PlaygroundPage />} />
                )}
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { AdminLayout } from "@/components/admin/AdminLayout";
import { MainLayout } from "@/components/layout/MainLayout";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProductsPage } from "@/pages/ProductsPage";

import { ProtectedAdminRoute } from "./ProtectedAdminRoute";
import { ProtectedUserRoute } from "./ProtectedUserRoute";

// Lazy loading: el código de cada página se descarga recién al visitarla y el primer ingreso pesa menos.
// Cada ruta se descarga al visitarla (RNF-07).
const AdminOrderList = lazy(() => import("@/components/admin/AdminOrderList").then((m) => ({ default: m.AdminOrderList })));
const AdminProductForm = lazy(() => import("@/components/admin/AdminProductForm").then((m) => ({ default: m.AdminProductForm })));
const AdminProductList = lazy(() => import("@/components/admin/AdminProductList").then((m) => ({ default: m.AdminProductList })));
const CartPage = lazy(() => import("@/pages/CartPage").then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage").then((m) => ({ default: m.CheckoutPage })));
const FavoritesPage = lazy(() => import("@/pages/FavoritesPage").then((m) => ({ default: m.FavoritesPage })));
const OrderDetailPage = lazy(() => import("@/pages/OrderDetailPage").then((m) => ({ default: m.OrderDetailPage })));
const OrdersPage = lazy(() => import("@/pages/OrdersPage").then((m) => ({ default: m.OrdersPage })));
const OrderSuccessPage = lazy(() => import("@/pages/OrderSuccessPage").then((m) => ({ default: m.OrderSuccessPage })));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage").then((m) => ({ default: m.ProductDetailPage })));
const SignInPage = lazy(() => import("@/pages/SignInPage").then((m) => ({ default: m.SignInPage })));
const SignUpPage = lazy(() => import("@/pages/SignUpPage").then((m) => ({ default: m.SignUpPage })));

// El playground solo existe en desarrollo: en producción no se genera su archivo.
const PlaygroundPage = import.meta.env.DEV
    ? lazy(() => import("@/pages/PlaygroundPage").then((m) => ({ default: m.PlaygroundPage })))
    : null;

// Mapa de la app: rutas públicas, rutas con sesión y rutas solo de admin, anidadas bajo su guard.
export function AppRoutes() {
    return (
        <Routes>
            {/* El panel tiene su propio layout, fuera del de la tienda. */}
            <Route element={<ProtectedAdminRoute />}>
                <Route path="admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="products" replace />} />
                    <Route path="products" element={<AdminProductList />} />
                    <Route path="products/new" element={<AdminProductForm />} />
                    <Route path="products/:id/edit" element={<AdminProductForm />} />
                    <Route path="orders" element={<AdminOrderList />} />
                </Route>
            </Route>

            <Route element={<MainLayout />}>
                <Route index element={<Navigate to="/products" replace />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:id" element={<ProductDetailPage />} />
                <Route path="signin" element={<SignInPage />} />
                <Route path="signup" element={<SignUpPage />} />
                <Route element={<ProtectedUserRoute />}>
                    <Route path="cart" element={<CartPage />} />
                    <Route path="favorites" element={<FavoritesPage />} />
                    <Route path="checkout" element={<CheckoutPage />} />
                    <Route path="checkout/success/:orderId" element={<OrderSuccessPage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="orders/:orderId" element={<OrderDetailPage />} />
                </Route>
                {PlaygroundPage && <Route path="playground" element={<PlaygroundPage />} />}
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

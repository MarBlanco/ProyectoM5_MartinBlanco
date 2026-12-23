import { Route, Routes } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaygroundPage } from "@/pages/PlaygroundPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { SignInPage } from "@/pages/SignInPage";
import { SignUpPage } from "@/pages/SignUpPage";

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<ProductsPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="signin" element={<SignInPage />} />
                <Route path="signup" element={<SignUpPage />} />
                {/* El playground solo existe en desarrollo. */}
                {import.meta.env.DEV && (
                    <Route path="playground" element={<PlaygroundPage />} />
                )}
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

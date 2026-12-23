import { Route, Routes } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaygroundPage } from "@/pages/PlaygroundPage";
import { ProductsPage } from "@/pages/ProductsPage";

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<ProductsPage />} />
                <Route path="products" element={<ProductsPage />} />
                {/* El playground solo existe en desarrollo. */}
                {import.meta.env.DEV && (
                    <Route path="playground" element={<PlaygroundPage />} />
                )}
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

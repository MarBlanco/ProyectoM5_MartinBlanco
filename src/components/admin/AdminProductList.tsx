import { useState } from "react";
import { Link } from "react-router-dom";

import { ProductToolbar } from "@/components/commerce/ProductToolbar";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Title } from "@/components/ui/Title";
import { useProducts } from "@/contexts/products/useProducts";
import { deleteProduct } from "@/services/products.service";
import type { Product } from "@/types/product.types";
import { AdminProductCard } from "./AdminProductCard";

export function AdminProductList() {
    const { products, isLoading, error, retryProducts } = useProducts();
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const remove = async (product: Product) => {
        if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;

        setDeletingId(product.id);
        setDeleteError(null);

        try {
            await deleteProduct(product.id);
            retryProducts();
        } catch (reason) {
            console.error("Error al eliminar el producto:", reason);
            setDeleteError(`No se pudo eliminar "${product.name}". Revisá tus permisos.`);
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <main className="flex flex-col gap-4">
            <Title>Productos</Title>
            <Link to="/admin/products/new" className="self-start underline">
                Nuevo producto
            </Link>
            <ProductToolbar />

            {deleteError && <p role="alert">{deleteError}</p>}

            {isLoading ? (
                <LoadingState message="Cargando productos..." />
            ) : error ? (
                <ErrorState message={error} onRetry={retryProducts} />
            ) : products.length === 0 ? (
                <EmptyState title="No hay productos" />
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-300 dark:border-gray-600">
                                <th className="py-2 pr-3">Imagen</th>
                                <th className="py-2 pr-3">Nombre</th>
                                <th className="py-2 pr-3">Precio</th>
                                <th className="py-2 pr-3">Stock</th>
                                <th className="py-2">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <AdminProductCard
                                    key={product.id}
                                    product={product}
                                    isDeleting={deletingId === product.id}
                                    onDelete={() => void remove(product)}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    );
}

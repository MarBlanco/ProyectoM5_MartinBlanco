
import { useState } from "react";
import { Button } from "../components/ui/Button";
import { ProductCard } from "../components/commerce/ProductCard";
import { ProductGrid } from "../components/commerce/ProductGrid";
import { Modal } from "../components/ui/Modal";
import { LoadingState } from "../components/feedback/LoadingState";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import type { Product } from "../types/Product";

type ProductLayout = "grid" | "list";
type UIStatus = "loading" | "empty" | "error" | "success";

export function PlaygroundPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [layout, setLayout] = useState<ProductLayout>("grid");
    const [status, setStatus] = useState<UIStatus>("success");

    const product: Product = {
        id: "playground-1",
        name: "Producto de prueba",
        nameLower: "producto de prueba",
        description: "Descripción del producto de prueba.",
        price: 25000,
        stock: 10,
        category: "Accesorios",
        categoryId: "accesorios",
        rating: 4.5,
        imageUrl: "",
    };

    const products: Product[] = status === "success" ? [product] : [];

    const handleAddToCart = (productId: string) => {
        console.log("Producto agregado:", productId);
    };

    const handleRetry = () => {
        setStatus("success");
    };

    return (
        <main className="playground">
            <h1>Component Playground</h1>
            <p>Espacio de prueba de los componentes reutilizables.</p>

            <section>
                <h2>Button</h2>

                <Button variant="solid" onClick={() => alert("Botón presionado")}>
                    Solid
                </Button>

                <Button variant="solid" size="sm" onClick={() => {}}>
                    Small
                </Button>

                <Button variant="solid" size="lg" loading onClick={() => {}}>
                    Loading
                </Button>

                <Button variant="link" href="https://henry.com">
                    Link
                </Button>
            </section>

            <section>
                <h2>ProductCard</h2>

                <select
                    value={layout}
                    onChange={(event) => setLayout(event.target.value as ProductLayout)}
                >
                    <option value="grid">Grid</option>
                    <option value="list">List</option>
                </select>

                {layout === "grid" ? (
                    <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                        layout="grid"
                        showPrice
                    />
                ) : (
                    <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                        layout="list"
                        showDescription
                    />
                )}
            </section>

            <section>
                <h2>ProductGrid</h2>
                <ProductGrid />
            </section>

            <section>
                <h2>States</h2>

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as UIStatus)}
                >
                    <option value="loading">Loading</option>
                    <option value="empty">Empty</option>
                    <option value="error">Error</option>
                    <option value="success">Success</option>
                </select>

                {status === "loading" && (
                    <LoadingState message="Cargando productos..." />
                )}

                {status === "empty" && products.length === 0 && (
                    <EmptyState
                        title="No hay productos"
                        description="Todavía no hay productos disponibles."
                        actionLabel="Volver a cargar"
                        onAction={handleRetry}
                    />
                )}

                {status === "error" && (
                    <ErrorState
                        message="No se pudieron cargar los productos."
                        onRetry={handleRetry}
                    />
                )}

                {status === "success" && products.length > 0 && (
                    <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                        layout="grid"
                        showPrice
                    />
                )}
            </section>

            <section>
                <h2>Modal</h2>

                <Button variant="solid" onClick={() => setIsModalOpen(true)}>
                    Abrir modal
                </Button>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Modal de prueba"
                >
                    <p>Este contenido se recibe mediante children.</p>

                    <Button
                        variant="solid"
                        onClick={() => setIsModalOpen(false)}
                    >
                        Cerrar
                    </Button>
                </Modal>
            </section>
        </main>
    );
}

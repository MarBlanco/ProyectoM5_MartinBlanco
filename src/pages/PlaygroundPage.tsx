
import { useState, type ReactNode } from "react";
import { Button } from "../components/ui/Button";
import { ProductCard } from "../components/commerce/ProductCard";
import { ProductList } from "../components/commerce/ProductList";
import { Modal } from "../components/ui/Modal";
import { LoadingState } from "../components/feedback/LoadingState";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { Title } from "../components/ui/Title";
import type { Product } from "../types/product.types";

type ProductLayout = "grid" | "list";
type UIStatus = "loading" | "empty" | "error" | "success";

// Un recuadro por componente.
function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="flex flex-col items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <Title size="h2">{title}</Title>
            {children}
        </section>
    );
}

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

    const handleRetry = () => {
        setStatus("success");
    };

    return (
        <main className="flex flex-col gap-4">
            <Title>Component Playground</Title>
            <p>Espacio de prueba de los componentes reutilizables.</p>

            <Section title="Button">
                <div className="flex flex-wrap items-center gap-3">
                    <Button variant="solid" onClick={() => alert("Botón presionado")}>
                        Solid
                    </Button>

                    <Button variant="solid" size="sm" onClick={() => {}}>
                        Small
                    </Button>

                    <Button variant="link" href="https://henry.com">
                        Link
                    </Button>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400">Ejemplo del estado loading:</p>
                <Button variant="solid" loading onClick={() => {}}>
                    Loading
                </Button>
            </Section>

            <Section title="ProductCard">

                <select
                    value={layout}
                    onChange={(event) => setLayout(event.target.value as ProductLayout)}
                >
                    <option value="grid">Grid</option>
                    <option value="list">List</option>
                </select>

                {layout === "grid" ? (
                    <div className="w-full max-w-xs">
                        <ProductCard product={product} layout="grid" showPrice />
                    </div>
                ) : (
                    <ProductCard
                        product={product}
                        layout="list"
                        showDescription
                    />
                )}
            </Section>

            <Section title="ProductList">
                <div className="w-full">
                    <ProductList />
                </div>
            </Section>

            <Section title="States">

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
                    >
                        <Button onClick={handleRetry}>Volver a cargar</Button>
                    </EmptyState>
                )}

                {status === "error" && (
                    <ErrorState
                        message="No se pudieron cargar los productos."
                        onRetry={handleRetry}
                    />
                )}

                {status === "success" && products.length > 0 && (
                    <div className="w-full max-w-xs">
                        <ProductCard product={product} layout="grid" showPrice />
                    </div>
                )}
            </Section>

            <Section title="Modal">

                <Button variant="solid" onClick={() => setIsModalOpen(true)}>
                    Abrir modal
                </Button>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Modal de prueba"
                >
                    <p>Este contenido se recibe mediante children.</p>
                </Modal>
            </Section>
        </main>
    );
}

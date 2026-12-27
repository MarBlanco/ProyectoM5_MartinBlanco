import { Pagination } from "@/components/commerce/Pagination";
import { ProductList } from "@/components/commerce/ProductList";
import { ProductToolbar } from "@/components/commerce/ProductToolbar";
import { Title } from "@/components/ui/Title";

export function ProductsPage() {
    return (
        <main className="flex flex-col gap-4">
            <Title>Catálogo de productos</Title>
            <ProductToolbar />
            <ProductList />
            <Pagination />
        </main>
    );
}

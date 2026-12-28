import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { EmptyState } from "@/components/feedback/EmptyState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Title } from "@/components/ui/Title";
import { useProducts } from "@/contexts/products/useProducts";
import { createProduct, getProductById, updateProduct } from "@/services/products.service";
import { uploadImage } from "@/services/upload.service";
import type { CategoryId, Product } from "@/types/product.types";
import { categories } from "@/utils/categories";
import { validateImage } from "@/utils/validateImage";
import { validateProduct, type ProductFormValues } from "@/utils/validateProduct";

const back = (
    <Link to="/admin/products" className="underline">
        Volver a productos
    </Link>
);

// Un solo formulario para crear y editar: la diferencia es si la URL trae un id.
// Con id edita (y precarga); sin id crea.
export function AdminProductForm() {
    const { id } = useParams();
    const [result, setResult] = useState<{ id: string; product: Product | null } | null>(null);

    useEffect(() => {
        if (!id) return;

        let cancelled = false;

        getProductById(id)
            .catch((error: unknown) => {
                console.error("Error al consultar el producto:", error);
                return null;
            })
            .then((product) => {
                if (!cancelled) setResult({ id, product });
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (!id) return <ProductFields />;
    if (result?.id !== id) return <LoadingState message="Cargando producto..." />;
    if (!result.product) return <EmptyState title="Producto no encontrado">{back}</EmptyState>;

    return <ProductFields product={result.product} />;
}

function ProductFields({ product }: { product?: Product }) {
    const navigate = useNavigate();
    const { retryProducts } = useProducts();
    const [values, setValues] = useState<ProductFormValues>({
        name: product?.name ?? "",
        description: product?.description ?? "",
        price: product ? String(product.price) : "",
        stock: product ? String(product.stock) : "",
        categoryId: product?.categoryId ?? "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [fileError, setFileError] = useState<string | null>(null);

    // Libera la vista previa al cambiarla o al salir del formulario.
    useEffect(
        () => () => {
            if (preview) URL.revokeObjectURL(preview);
        },
        [preview]
    );

    const pickImage = (event: ChangeEvent<HTMLInputElement>) => {
        const picked = event.target.files?.[0] ?? null;
        const invalid = picked && validateImage(picked);
        const accepted = invalid ? null : picked;

        setFileError(invalid);
        setFile(accepted);
        setPreview(accepted && URL.createObjectURL(accepted));
        if (invalid) event.target.value = "";
    };

    const shownImage = preview ?? product?.imageUrl;

    // Después del primer intento, los errores se actualizan mientras se escribe.
    const errors = submitted ? validateProduct(values) : {};

    const change = (field: keyof ProductFormValues) => (event: { target: { value: string } }) =>
        setValues((prev) => ({ ...prev, [field]: event.target.value }));

    // Orden del guardado: validar, subir la imagen a S3 y recién después guardar el producto con su URL.
    const save = async (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        setSaveError(null);

        if (Object.keys(validateProduct(values)).length > 0) return;

        setSaving(true);

        // Sin imagen nueva se conserva la anterior.
        let imageUrl = product?.imageUrl ?? "";

        if (file) {
            try {
                imageUrl = await uploadImage(file);
            } catch (error) {
                console.error("Error al subir la imagen:", error);
                setSaveError("No se pudo subir la imagen. El producto no se guardó.");
                setSaving(false);
                return;
            }
        }

        try {
            const data = {
                name: values.name.trim(),
                description: values.description.trim(),
                price: Number(values.price),
                stock: Number(values.stock),
                categoryId: values.categoryId as CategoryId,
                imageUrl,
            };

            if (product) await updateProduct(product.id, data);
            else await createProduct(data);

            retryProducts();
            navigate("/admin/products");
        } catch (error) {
            console.error("Error al guardar el producto:", error);
            setSaveError("No se pudo guardar. Revisá tus permisos y la conexión.");
            setSaving(false);
        }
    };

    const error = (field: keyof ProductFormValues) =>
        errors[field] && (
            <p role="alert" className="text-red-600 dark:text-red-400">
                {errors[field]}
            </p>
        );

    return (
        <main className="flex max-w-md flex-col gap-4">
            {back}
            <Title>{product ? "Editar producto" : "Nuevo producto"}</Title>

            <form noValidate onSubmit={(event) => void save(event)} className="flex flex-col gap-3">
                <TextField label="Nombre" value={values.name} onChange={change("name")} />
                {error("name")}
                <TextField label="Descripción" value={values.description} onChange={change("description")} />
                <TextField label="Precio" type="number" min="0" value={values.price} onChange={change("price")} />
                {error("price")}
                <TextField label="Stock" type="number" min="0" value={values.stock} onChange={change("stock")} />
                {error("stock")}

                <div className="flex flex-col gap-1">
                    <label htmlFor="product-category">Categoría</label>
                    <select id="product-category" value={values.categoryId} onChange={change("categoryId")}>
                        <option value="">Elegí una categoría</option>
                        {Object.entries(categories).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>
                {error("categoryId")}

                <div className="flex flex-col gap-1">
                    <label htmlFor="product-image">Imagen</label>
                    <input
                        id="product-image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={pickImage}
                    />
                    {shownImage && (
                        <img src={shownImage} alt="Vista previa" className="h-32 w-32 object-cover" />
                    )}
                </div>
                {fileError && (
                    <p role="alert" className="text-red-600 dark:text-red-400">
                        {fileError}
                    </p>
                )}

                {saveError && <p role="alert">{saveError}</p>}

                <Button type="submit" disabled={saving}>
                    {saving ? "Guardando..." : "Guardar"}
                </Button>
            </form>
        </main>
    );
}

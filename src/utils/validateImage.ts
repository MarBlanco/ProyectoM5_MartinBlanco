const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

// Aviso temprano en el navegador; la función /api/presign vuelve a validar.
export function validateImage(file: File): string | null {
    if (!ALLOWED_TYPES.includes(file.type)) return "Solo se permiten imágenes JPG, PNG o WebP.";
    if (file.size > MAX_BYTES) return "La imagen no puede superar los 5 MB.";

    return null;
}

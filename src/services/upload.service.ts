import { auth } from "@/config/firebase";

// Subida en dos pasos: se pide una URL firmada a nuestra función y el navegador sube directo a S3.
// Las claves de AWS nunca llegan al frontend.
// La función firma la URL y el archivo va directo del navegador a S3.
export async function uploadImage(file: File): Promise<string> {
    const idToken = await auth.currentUser?.getIdToken();

    const response = await fetch("/api/presign", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ filename: file.name, contentType: file.type, size: file.size }),
    });
    if (!response.ok) throw new Error("No se pudo crear la URL firmada");

    const { url, publicUrl } = (await response.json()) as { url: string; publicUrl: string };

    const upload = await fetch(url, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
    if (!upload.ok) throw new Error("No se pudo subir la imagen a S3");

    return publicUrl;
}

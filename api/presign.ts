import { randomUUID } from "node:crypto";

import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

function initAdmin() {
    if (getApps().length) return;

    const account = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!account) throw new Error("Falta FIREBASE_SERVICE_ACCOUNT");

    initializeApp({ credential: cert(JSON.parse(account)) });
}

// Sin espacios, acentos ni barras: el nombre termina dentro de una URL.
const cleanName = (filename: string) =>
    filename
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9.]+/g, "-")
        .slice(-60);

// Vercel Function: corre en el servidor, donde están las claves de AWS. Valida el token, que sea admin,
// el tipo y el tamaño, y devuelve una URL que vence a los 10 minutos.
export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });

    try {
        initAdmin();

        const idToken = req.headers.authorization?.replace("Bearer ", "");
        if (!idToken) return res.status(401).json({ error: "Falta iniciar sesión" });

        let uid: string;
        try {
            uid = (await getAuth().verifyIdToken(idToken)).uid;
        } catch {
            return res.status(401).json({ error: "Sesión inválida" });
        }

        const profile = await getFirestore().collection("users").doc(uid).get();
        if (profile.data()?.role !== "admin") {
            return res.status(403).json({ error: "Solo un admin puede subir imágenes" });
        }

        const { filename, contentType, size } = req.body ?? {};

        if (typeof filename !== "string" || !filename || typeof contentType !== "string") {
            return res.status(400).json({ error: "Faltan filename o contentType" });
        }
        if (!ALLOWED_TYPES.includes(contentType)) {
            return res.status(400).json({ error: "Solo JPG, PNG o WebP" });
        }
        if (!Number.isInteger(size) || size <= 0 || size > MAX_BYTES) {
            return res.status(400).json({ error: "La imagen no puede superar los 5 MB" });
        }

        const { S3_BUCKET, AWS_REGION } = process.env;
        if (!S3_BUCKET || !AWS_REGION) throw new Error("Faltan S3_BUCKET o AWS_REGION");

        // Sin esto el SDK firma el checksum de un cuerpo vacío y S3 rechaza el archivo.
        const s3 = new S3Client({ region: AWS_REGION, requestChecksumCalculation: "WHEN_REQUIRED" });
        const objectPath = `products/${randomUUID()}-${cleanName(filename)}`;

        // Tipo y tamaño quedan firmados: S3 rechaza un archivo distinto al declarado.
        const url = await getSignedUrl(
            s3,
            new PutObjectCommand({
                Bucket: S3_BUCKET,
                Key: objectPath,
                ContentType: contentType,
                ContentLength: size,
            }),
            { expiresIn: 600, signableHeaders: new Set(["content-type"]) }
        );

        return res.status(200).json({
            url,
            publicUrl: `https://${S3_BUCKET}.s3.${AWS_REGION}.amazonaws.com/${objectPath}`,
        });
    } catch (error) {
        console.error("Error en /api/presign:", error);
        return res.status(500).json({ error: "No se pudo crear la URL firmada" });
    }
}

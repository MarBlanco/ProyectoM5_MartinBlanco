const messages: Record<string, string> = {
    "auth/invalid-credential": "El email o la contraseña no son correctos.",
    "auth/wrong-password": "El email o la contraseña no son correctos.",
    "auth/user-not-found": "El email o la contraseña no son correctos.",
    "auth/invalid-email": "El email no tiene un formato válido.",
    "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/popup-closed-by-user": "Se cerró la ventana de Google antes de terminar.",
    "auth/popup-blocked": "El navegador bloqueó la ventana de Google. Permitila e intentá de nuevo.",
    "auth/network-request-failed": "No hay conexión. Revisá tu internet e intentá de nuevo.",
    "auth/too-many-requests": "Demasiados intentos. Esperá unos minutos.",
    "auth/operation-not-allowed": "Este método de ingreso no está habilitado.",
};

// Nunca se muestra el código técnico de Firebase.
export function getAuthErrorMessage(error: unknown): string {
    const code = (error as { code?: unknown } | null)?.code;

    return (
        (typeof code === "string" && messages[code]) ||
        "No pudimos completar la operación. Intentá de nuevo."
    );
}

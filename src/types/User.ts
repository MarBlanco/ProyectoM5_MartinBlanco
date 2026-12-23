export type UserRole = "customer" | "admin";

// Usuario de la app: identidad de Firebase Auth más el rol guardado en users/{uid}.
export interface User {
    uid: string;
    email: string;
    displayName: string;
    // null: sin documento o con un rol inválido, por lo tanto sin permisos.
    role: UserRole | null;
}

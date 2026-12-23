export type Role = "customer" | "admin";

// Usuario de la app: identidad de Firebase Auth más el rol guardado en users/{uid}.
export interface AuthUser {
    uid: string;
    email: string;
    displayName: string;
    // null: sin documento o con un rol inválido, por lo tanto sin permisos.
    role: Role | null;
}

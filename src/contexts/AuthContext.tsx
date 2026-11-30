
/* eslint-disable react-refresh/only-export-components */
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { User } from "../types/User";

// Información que compartirá el contexto.
interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
}

// Creamos el contexto.
const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

// Props del Provider.
interface AuthProviderProps {
    children: ReactNode;
}

// Provider de autenticación.
export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);

    // Simula el inicio de sesión.
    const login = (user: User) => {
        setUser(user);
    };

    // Cierra la sesión.
    const logout = () => {
        setUser(null);
    };

    const isAuthenticated = user !== null;

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook con Guard.
export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
}

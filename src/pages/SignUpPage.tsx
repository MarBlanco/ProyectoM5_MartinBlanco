import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { AuthForm } from "@/components/layout/AuthForm";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/contexts/auth/useAuth";

export function SignUpPage() {
    const { signUp } = useAuth();
    const { state } = useLocation();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");

    const validate = () => {
        if (!name.trim()) return "Escribí tu nombre.";
        if (password !== confirmation) return "Las contraseñas no coinciden.";
        return null;
    };

    return (
        <AuthForm
            title="Crear cuenta"
            submitLabel="Registrarme"
            validate={validate}
            onSubmit={() => signUp(name.trim(), email.trim(), password)}
            footer={
                <>
                    ¿Ya tenés cuenta?{" "}
                    <Link to="/signin" state={state} className="underline">
                        Ingresá
                    </Link>
                </>
            }
        >
            <TextField
                label="Nombre"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
            />
            <TextField
                label="Email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />
            <TextField
                label="Contraseña"
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />
            <TextField
                label="Repetir contraseña"
                type="password"
                autoComplete="new-password"
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
            />
        </AuthForm>
    );
}

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { AuthForm } from "@/components/layout/AuthForm";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/contexts/auth/useAuth";

export function SignInPage() {
    const { signIn } = useAuth();
    const { state } = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <AuthForm
            title="Ingresar"
            submitLabel="Ingresar"
            onSubmit={() => signIn(email.trim(), password)}
            footer={
                <>
                    ¿No tenés cuenta?{" "}
                    <Link to="/signup" state={state} className="underline">
                        Registrate
                    </Link>
                </>
            }
        >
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
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />
        </AuthForm>
    );
}

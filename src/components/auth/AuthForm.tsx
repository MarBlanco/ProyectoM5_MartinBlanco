import { useState, type FormEvent, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useAuth } from "@/contexts/auth/useAuth";
import { getAuthErrorMessage } from "@/utils/authErrors";

interface AuthFormProps {
    title: string;
    submitLabel: string;
    // Devuelve un mensaje si los datos no son válidos.
    validate?: () => string | null;
    onSubmit: () => Promise<void>;
    children: ReactNode;
    footer: ReactNode;
}

// Composición: ingreso y registro comparten este formulario y solo cambian campos y acción.
// Parte común de ingreso y registro: errores, envío, Google y redirección.
export function AuthForm({ title, submitLabel, validate, onSubmit, children, footer }: AuthFormProps) {
    const { user, signinWithGoogle } = useAuth();
    const location = useLocation();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Vuelve a la página que pidió el ingreso.
    const from = (location.state as { from?: string } | null)?.from ?? "/";

    if (user) return <Navigate to={from} replace />;

    const run = async (access: () => Promise<void>) => {
        setError(null);
        setSubmitting(true);
        try {
            await access();
        } catch (reason) {
            setError(getAuthErrorMessage(reason));
        } finally {
            setSubmitting(false);
        }
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        const invalid = validate?.() ?? null;

        if (invalid) {
            setError(invalid);
            return;
        }

        void run(onSubmit);
    };

    return (
        <main className="mx-auto mt-6 flex w-full max-w-sm flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <Title>{title}</Title>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {children}

                {error && (
                    <p role="alert" className="text-red-600 dark:text-red-400">
                        {error}
                    </p>
                )}

                <Button type="submit" disabled={submitting}>
                    {submitting ? "Un momento..." : submitLabel}
                </Button>
            </form>

            <Button color="info" disabled={submitting} onClick={() => void run(signinWithGoogle)}>
                Continuar con Google
            </Button>

            <p>{footer}</p>
        </main>
    );
}

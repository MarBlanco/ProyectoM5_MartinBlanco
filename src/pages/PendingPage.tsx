// Marcador para rutas ya protegidas cuya pantalla llega en un ticket posterior.
export function PendingPage({ title }: { title: string }) {
    return (
        <main>
            <h1>{title}</h1>
            <p>Esta sección está en construcción.</p>
        </main>
    );
}

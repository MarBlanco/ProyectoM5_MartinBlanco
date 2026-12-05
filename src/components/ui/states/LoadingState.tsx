
interface LoadingStateProps {
    message?: string;
}

export function LoadingState({
    message = "Cargando productos...",
}: LoadingStateProps) {
    return (
        <div className="loading-state">
            <p>{message}</p>
        </div>
    );
}

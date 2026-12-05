
interface ErrorStateProps {
    message: string;
    onRetry?: () => void;
}

export function ErrorState({
    message,
    onRetry,
}: ErrorStateProps) {
    return (
        <div className="error-state">
            <p>{message}</p>

            {onRetry && (
                <button onClick={onRetry}>
                    Intentar nuevamente
                </button>
            )}
        </div>
    );
}

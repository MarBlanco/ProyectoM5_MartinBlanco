import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <div role="alert" className="flex flex-col items-start gap-3 py-4">
            <p>{message}</p>
            <Button onClick={onRetry}>Intentar nuevamente</Button>
        </div>
    );
}

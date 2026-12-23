import { Spinner } from "@/components/ui/Spinner";

export function LoadingState({ message = "Cargando..." }: { message?: string }) {
    return (
        <div role="status" className="flex items-center gap-3 py-4">
            <Spinner />
            <p>{message}</p>
        </div>
    );
}

export function ProductSkeletons({ count = 6 }: { count?: number }) {
    return (
        <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <span className="sr-only">Cargando productos...</span>

            {Array.from({ length: count }, (_, index) => (
                <div
                    key={index}
                    aria-hidden="true"
                    className="h-40 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
                />
            ))}
        </div>
    );
}

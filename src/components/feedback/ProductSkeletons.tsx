export function ProductSkeletons({ count = 6 }: { count?: number }) {
    return (
        <div role="status" className="flex flex-col gap-3">
            <span className="sr-only">Cargando productos...</span>

            {Array.from({ length: count }, (_, index) => (
                <div
                    key={index}
                    aria-hidden="true"
                    className="h-40 w-full max-w-[280px] animate-pulse rounded-lg bg-gray-200"
                />
            ))}
        </div>
    );
}

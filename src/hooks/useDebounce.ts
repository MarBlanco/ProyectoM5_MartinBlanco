import { useEffect, useState } from "react";

// Hook propio: entrega el valor cuando se deja de escribir, para no consultar Firestore en cada tecla.
// La limpieza cancela el temporizador anterior.
export const useDebounce = <T,>(value: T, delay: number = 400): T => {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timeout);
    }, [value, delay]);

    return debouncedValue;
};
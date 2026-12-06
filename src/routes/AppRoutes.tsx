
import { useEffect, useState } from "react";

import { ProductsPage } from "../pages/ProductsPage";
import { PlaygroundPage } from "../pages/PlaygroundPage";

export function AppRoutes() {
    const [currentPath, setCurrentPath] = useState(
        window.location.pathname
    ); // Guarda la ruta actual.

    useEffect(() => {
        const handlePopState = () => {
            setCurrentPath(window.location.pathname);
        }; // Detecta Atrás y Adelante del navegador.

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    const navigate = (path: string) => {
        window.history.pushState({}, "", path);
        setCurrentPath(path);
    }; // Cambia la ruta sin recargar la página.

    return (
        <>
            <nav>
                <button onClick={() => navigate("/")}>
                    Productos
                </button>

                <button onClick={() => navigate("/playground")}>
                    Playground
                </button>
            </nav>

            {currentPath === "/playground" ? (
                <PlaygroundPage />
            ) : (
                <ProductsPage />
            )}
        </>
    );
}

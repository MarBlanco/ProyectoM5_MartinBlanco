
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { AppProviders } from "./contexts/AppProviders";

import "./index.css";

// Punto de entrada: monta React en el HTML y envuelve la app con los providers globales.
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AppProviders>
            <App />
        </AppProviders>
    </StrictMode>
);

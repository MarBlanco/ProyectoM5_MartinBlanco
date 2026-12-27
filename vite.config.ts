import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    build: {
        rolldownOptions: {
            output: {
                // Las librerías grandes van aparte y el navegador las guarda entre versiones.
                codeSplitting: {
                    groups: [
                        { name: "webchannel", test: /node_modules[\\/]@firebase[\\/]webchannel/ },
                        { name: "firestore", test: /node_modules[\\/]@firebase[\\/]firestore/ },
                        { name: "firebase", test: /node_modules[\\/]@?firebase/ },
                        { name: "react", test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
                    ],
                },
            },
        },
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/test/setup.ts",
        // Sin esto, los archivos que ningún test carga no cuentan en la cobertura.
        coverage: { include: ["src/**/*.{ts,tsx}", "api/**/*.ts"] },
    },
});

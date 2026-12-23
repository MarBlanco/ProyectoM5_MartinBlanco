import { useContext } from "react";
import { ProductsContext } from "./ProductsContext";

export const useProducts = () => {
    const context = useContext(ProductsContext);

    if (!context) {
        throw new Error("useProducts debe utilizarse dentro de ProductsProvider");
    }

    return context;
};

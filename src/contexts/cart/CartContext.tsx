
/* eslint-disable react-refresh/only-export-components */

import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { CartItem } from "../../types/CartItem";
import { useAuth } from "../auth/AuthContext";

interface CartContextType {
    items: CartItem[];
    addToCart: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(
    undefined
);

interface CartProviderProps {
    children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
    const { user } = useAuth();

    const [carts, setCarts] = useState<Record<string, CartItem[]>>({});

    const cartKey = user?.id ?? "guest";
    const items = carts[cartKey] ?? [];

    const addToCart = (productId: string) => {
        setCarts((currentCarts) => {
            const currentItems = currentCarts[cartKey] ?? [];

            const existingItem = currentItems.find(
                (item) => item.productId === productId
            );

            const updatedItems = existingItem
                ? currentItems.map((item) =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
                : [...currentItems, { productId, quantity: 1 }];

            return {
                ...currentCarts,
                [cartKey]: updatedItems,
            };
        });
    };

    const removeFromCart = (productId: string) => {
        setCarts((currentCarts) => ({
            ...currentCarts,
            [cartKey]: items.filter(
                (item) => item.productId !== productId
            ),
        }));
    };

    const updateQuantity = (
        productId: string,
        quantity: number
    ) => {
        if (!Number.isInteger(quantity) || quantity < 1) {
            return;
        }

        setCarts((currentCarts) => ({
            ...currentCarts,
            [cartKey]: items.map((item) =>
                item.productId === productId
                    ? { ...item, quantity }
                    : item
            ),
        }));
    };

    const clearCart = () => {
        setCarts((currentCarts) => ({
            ...currentCarts,
            [cartKey]: [],
        }));
    };

    const total = items.reduce(
        (accumulator, item) => accumulator + item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                total,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (context === undefined) {
        throw new Error(
            "useCart debe utilizarse dentro de CartProvider"
        );
    }

    return context;
}

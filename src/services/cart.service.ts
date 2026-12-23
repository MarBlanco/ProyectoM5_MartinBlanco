import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "@/config/firebase";
import { parseCartItems } from "@/utils/cartStorage";
import type { CartItem } from "@/types/CartItem";

export const CartService = {
    /** Devuelve null si el usuario todavía no tiene carrito en la nube. */
    async loadCart(userId: string): Promise<CartItem[] | null> {
        const snapshot = await getDoc(doc(db, "carts", userId));

        return snapshot.exists() ? parseCartItems(snapshot.data().items) : null;
    },

    async saveCart(userId: string, items: CartItem[]): Promise<void> {
        await setDoc(doc(db, "carts", userId), { items, updatedAt: serverTimestamp() });
    },
};

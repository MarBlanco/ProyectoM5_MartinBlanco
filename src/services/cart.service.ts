import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "@/config/firebase";
import type { CartItem, CartItemRef } from "@/types/cartItem.types";
import { parseCartRefs, toCartRefs } from "@/utils/cartStorage";

/** Devuelve null si el usuario todavía no tiene carrito en la nube. */
export async function loadCart(userId: string): Promise<CartItemRef[] | null> {
    const snapshot = await getDoc(doc(db, "carts", userId));

    return snapshot.exists() ? parseCartRefs(snapshot.data().items) : null;
}

export async function saveCart(userId: string, items: CartItem[]): Promise<void> {
    await setDoc(doc(db, "carts", userId), {
        items: toCartRefs(items),
        updatedAt: serverTimestamp(),
    });
}

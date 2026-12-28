import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
    type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "@/config/firebase";
import type { AuthUser, Role } from "@/types/auth.types";

function toRole(value: unknown): Role | null {
    return value === "customer" || value === "admin" ? value : null;
}

function toUser(firebaseUser: FirebaseUser, data?: Record<string, unknown>): AuthUser {
    const storedName = typeof data?.displayName === "string" ? data.displayName : "";

    return {
        uid: firebaseUser.uid,
        email: firebaseUser.email ?? "",
        displayName: storedName || firebaseUser.displayName || "",
        role: toRole(data?.role),
    };
}

// Lee el perfil sin crear nada. Se usa al restaurar una sesión.
export async function getUserProfile(firebaseUser: FirebaseUser): Promise<AuthUser> {
    const snapshot = await getDoc(doc(db, "users", firebaseUser.uid));

    return toUser(firebaseUser, snapshot.data());
}

// Firebase Auth no guarda roles: el perfil con el rol vive en Firestore (users/{uid}).
// Todos nacen como customer; el admin se asigna a mano.
// Crea users/{uid} como customer solo si todavía no existe.
export async function ensureProfile(firebaseUser: FirebaseUser, name?: string): Promise<AuthUser> {
    const reference = doc(db, "users", firebaseUser.uid);
    const snapshot = await getDoc(reference);

    if (snapshot.exists()) {
        return toUser(firebaseUser, snapshot.data());
    }

    const profile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email ?? "",
        displayName: name ?? firebaseUser.displayName ?? "",
        role: "customer",
    };

    await setDoc(reference, { ...profile, createdAt: serverTimestamp() });

    return toUser(firebaseUser, profile);
}

export async function signupService(name: string, email: string, password: string): Promise<AuthUser> {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });

    return ensureProfile(user, name);
}

export async function signinService(email: string, password: string): Promise<AuthUser> {
    const { user } = await signInWithEmailAndPassword(auth, email, password);

    return ensureProfile(user);
}

export async function signinWithGoogleService(): Promise<AuthUser> {
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());

    return ensureProfile(user);
}

export function signoutService(): Promise<void> {
    return signOut(auth);
}

export function subscribeToAuth(callback: (firebaseUser: FirebaseUser | null) => void) {
    return onAuthStateChanged(auth, callback);
}

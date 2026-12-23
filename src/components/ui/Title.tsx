import type { ReactNode } from "react";

interface TitleProps {
    children: ReactNode;
    size?: "h1" | "h2";
}

export function Title({ children, size = "h1" }: TitleProps) {
    const Tag = size;

    return <Tag className={size === "h1" ? "text-3xl font-bold" : "text-xl font-semibold"}>{children}</Tag>;
}

import type { ReactNode } from "react";

type ButtonSize = "sm" | "md" | "lg";
type ButtonColor = "primary" | "info" | "success" | "danger";

type SharedProps = {
    size?: ButtonSize;
    color?: ButtonColor;
    children: ReactNode;
    "aria-label"?: string;
};

type SolidButtonProps = {
    variant?: "solid";
    onClick?: () => void;
    type?: "button" | "submit";
    disabled?: boolean;
    loading?: boolean;
};

type LinkButtonProps = { variant: "link"; href: string; target?: string };

// Unión discriminada por variant: TypeScript no deja mezclar props de enlace con props de botón.
export type ButtonProps = SharedProps & (SolidButtonProps | LinkButtonProps);

const sizes: Record<ButtonSize, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
};

const colors: Record<ButtonColor, string> = {
    primary: "bg-blue-600 hover:bg-blue-700",
    info: "bg-gray-600 hover:bg-gray-700",
    success: "bg-green-700 hover:bg-green-800",
    danger: "bg-red-600 hover:bg-red-700",
};

// El botón no decide nada: decide quien lo invoca.
export function Button(props: ButtonProps) {
    const { size = "md", color = "primary", children } = props;
    const className = `inline-block cursor-pointer rounded-md font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${colors[color]}`;

    if (props.variant === "link") {
        const target = props.target ?? "_blank";

        return (
            <a
                className={className}
                href={props.href}
                target={target}
                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                aria-label={props["aria-label"]}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={props.type ?? "button"}
            className={className}
            onClick={props.onClick}
            disabled={props.disabled || props.loading}
            aria-label={props["aria-label"]}
        >
            {props.loading ? "Cargando..." : children}
        </button>
    );
}

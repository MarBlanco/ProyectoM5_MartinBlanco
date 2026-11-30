
import type { ReactNode } from "react";
import "./Button.css";

type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
    size?: ButtonSize;
    children?: ReactNode;
}

interface SolidButtonProps extends BaseButtonProps {
    variant: "solid";
    onClick: () => void;
    disabled?: boolean;
    loading?: boolean;
    href?: never;
    target?: never;
}

interface LinkButtonProps extends BaseButtonProps {
    variant: "link";
    href: string;
    target?: "_blank" | "_self";
    onClick?: never;
    disabled?: never;
    loading?: never;
}

type ButtonProps = SolidButtonProps | LinkButtonProps;

export function Button(props: ButtonProps) {
    const { size = "md", children } = props;

    const className = `button button--${size} button--${props.variant}`;

    if (props.variant === "solid") {
        return (
            <button
                type="button"
                className={className}
                onClick={props.onClick}
                disabled={props.disabled || props.loading}
            >
                {props.loading ? "Cargando..." : children}
            </button>
        );
    }

    return (
        <a
            className={className}
            href={props.href}
            target={props.target}
            rel={props.target === "_blank" ? "noopener noreferrer" : undefined}
        >
            {children}
        </a>
    );
}

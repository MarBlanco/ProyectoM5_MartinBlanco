import { useId, type InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export function TextField({ label, ...inputProps }: TextFieldProps) {
    const id = useId();

    return (
        <div className="flex flex-col gap-1 text-left">
            <label htmlFor={id}>{label}</label>
            <input id={id} {...inputProps} />
        </div>
    );
}

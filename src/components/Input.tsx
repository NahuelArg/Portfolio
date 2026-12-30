import { ChangeEvent, FC, HTMLInputTypeAttribute } from "react";

export type FieldChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

interface IInputProps {
    name: string;
    label: string;
    value: string;
    type?: HTMLInputTypeAttribute;
    autoComplete?: string;
    isTextArea?: boolean;
    onChange: (e: FieldChangeEvent) => void;
}

const FIELD_CLASS =
    "mt-2 w-full rounded border border-muted bg-surface px-4 py-3 text-base text-text transition-colors focus:border-accent";

const Input: FC<IInputProps> = ({ name, label, value, type = "text", autoComplete, isTextArea = false, onChange }) => {
    const id = `contact-${name}`;
    const field = { id, name, value, onChange, required: true, className: FIELD_CLASS };
    return (
        <div>
            <label htmlFor={id} className="font-mono text-sm text-muted">{label}</label>
            {isTextArea ? <textarea rows={6} {...field} /> : <input type={type} autoComplete={autoComplete} {...field} />}
        </div>
    );
};

export default Input;

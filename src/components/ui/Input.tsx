interface InputProps {
    label: string;
    name: string;
    type?: string;
    value: string;
    placeholder?: string;
    error?: string;
    min?: number;
    step?: number;
    className?: string;
    onChange: (
    event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
) => void;
}
function Input({
    label,
    name,
    min,
    step,
    type = "text",
    value,
    placeholder,
    className,
    error,
    onChange,
}: InputProps) {
    return (
        <div className="form-field">
            <label htmlFor={name}>{label}</label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                min={min}
                step={step}
                className={`${className ?? ""} ${error ? "input-error" : ""}`}
            />

            {error && (
                <p className="error-message">{error}</p>
            )}
        </div>
    );
}

export default Input;
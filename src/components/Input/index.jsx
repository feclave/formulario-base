import { useForm } from "../../contexts/FormContext";

function Input({
    id,
    name,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    min,
    max,
    pattern,
    inputMode,
    accept,
    required = false,
    disabled = false,
    helperText = "",
}) {
    const { state, dispatch } = useForm(); //dá acesso ao contexto global
    const value = state.formData[name] || "";
    const error = state.errors[name] || "";
    const isCheck = type === "checkbox" || type === "radio";
    const filled = value.trim() !== ""; // true se tiver algo digitado

    const handleChange = (e) => {
        dispatch({
            type: "UPDATE_FIELD",
            payload: { name, value: e.target.value },
        });
    };

    const borderColor =
        required && !filled
            ? "border-yellow-400 focus:ring-yellow-400"
            : error                                         //adiciona mais uma verificação no ternário caro o valor inserido não esteja correto
                ? "border-red-500 focus:ring-red-500"
                : "border-blue-500 focus:ring-blue-500";

    return (
        <div
            className={`w-full ${isCheck
                ? "flex items-center gap-2" //estilo quando o input for tipo radio ou checkbox
                : "flex flex-col space-y-1"
                }`}
        >
            {label && (
                <label htmlFor={id}
                    className={`text-sm font-medium ${disabled ? "text-gray-400" : "text-gray-700"
                        } ${isCheck ? "order-2" : ""}`}
                >
                    {label}
                    {required && <span className="text-yellow-500 ml-1">*</span>}
                </label>
            )}

            <input
                id={id}
                name={name}
                type={type}
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                min={min}
                max={max}
                pattern={pattern}
                inputMode={inputMode}
                accept={accept}
                required={required}
                disabled={disabled}
                className={`
                    ${isCheck ? "order-1 w-5 h-5 accent-blue-500" : "px-3 py-2"}
                    border rounded-md outline-none transition-all duration-200
                    placeholder-gray-400 bg-white text-gray-800
                    focus:ring-2 ${borderColor}
                    ${disabled ? "bg-gray-100 cursor-not-allowed opacity-70" : ""}
                  `}
            />
            {error && <small className="text-xs text-red-500">{error}</small>}
            {!error && helperText && (
                <small className="text-xs text-gray-500">{helperText}</small>
            )}
        </div>
    );
}

export default Input;

//type: text, number, color, date, email, tel, file, radio, checkbox
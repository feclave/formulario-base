import { useState } from "react";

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
    const isCheck = type === "checkbox" || type === "radio";
    const [filled, setFilled] = useState(false);
    const [error, setError] = useState("");

    // Atualiza imediatamente o estado "filled" conforme digita
    const handleChange = (e) => {
        const val = e.target.value;
        setFilled(val.trim() !== ""); // true se tiver algo digitado
        onChange && onChange(e); // mantém compatibilidade com o controle externo

        if (type === "email") { //faz uma verificação para o formato do email digitado
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (val && !emailRegex.test(val)) {
                setError("Digite um e-mail válido (ex: nome@dominio.com)");
            } else {
                setError("");
            }
        }
        else if (name === "idade" || type === "tel") { //faz uma verificação para o formato de número digitado
            const numberRegex = /^[0-9]{0,11}$/;
            if (val && !numberRegex.test(val)) {
                setError("Digite apenas números.");
            }
            else if (name === "idade" && val !== "" && (Number(val) < (min ?? 0) || Number(val) > (max ?? 999))) { //adiciona a lógica para definir um intervalo min e max
                setError(`A idade deve estar entre ${min} e ${max} anos.`);
            }
            else {
                setError("");
            }
        }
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
            {helperText && (
                <small className="text-xs text-gray-500">{helperText}</small>
            )}
        </div>
    );
}

//type: text, number, color, date, email, tel, file, radio, checkbox
//useState usado para ver se o campo está preenchido ou não e alterar as cores da borda
/*para que o campo de idade registrasse os eventos de lógica utilizados foi necessário alterar 
o type de number para text e usar o nome do input (idade) como referëncia */

export default Input;
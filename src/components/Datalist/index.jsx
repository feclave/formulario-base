function Datalist({
    id,
    name,
    type = "text",
    label,
    options = [],
    value,
    onChange,
    placeholder = "",
    required = false,
    disabled = false,
    helperText = "",
}) { //onCHange é necessário para usar o useState e gravar a seleção

    const listId = `${id}-list`; //gera um id único para o datalist e evita conflitos
    const isFilled = value && value.trim() !== ""; //vê se foi inserido algum valor e remove os espaços antes e depois da string (trim)

    return (
        <div className="flex flex-col space-y-1 w-full">
            {label && (
                <label
                    htmlFor={id}
                    className={`text-sm font-medium ${disabled ? "text-gray-400" : "text-gray-700"
                        }`}
                >
                    {label}
                    {required && <span className="text-yellow-500 ml-1">*</span>}
                </label>
            )}

            <input
                list={listId}
                id={id}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                className={`
                    px-3 py-2 border rounded-md outline-none transition-all duration-200
                    bg-white text-gray-800 placeholder-gray-400
                    focus:ring-2 border-blue-500 focus:ring-blue-500 hover:border-blue-400 cursor-text
                    ${disabled ? "bg-gray-100 cursor-not-allowed opacity-70" : ""}
                    `}
            />
            <datalist id={listId}>
                {options.map((option, index) =>
                    typeof option === "string" ? (
                        <option key={index} value={option} />
                    ) : (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    )
                )}
            </datalist>

            {helperText && (
                <small className="text-xs text-gray-500">{helperText}</small>
            )}

        </div>
    )
}

//label && renderiza <label> apenas se o rótulo existir, assim o componente pode ser usado sem rótulo também

/*
options.map percorre o array de options e cria um <option> para cada valor da lista
em seguida ele verifica se o option é uma string, se sim a versão mais simples é renderizada\
caso contrário a versão mais completa com chave e valor será renderizada
*/

//para formulários com integração é melhor usar a versão avançada

export default Datalist
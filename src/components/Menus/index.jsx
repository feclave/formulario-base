function Menu({ id, name, label, options = [], value, onChange, required = false, disabled = false }) { //onChange para ser usado em um componente pai juntamente com useState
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

            <select
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={`
              px-3 py-2 border rounded-md outline-none transition-all duration-200
              bg-white text-gray-800 placeholder-gray-400
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              hover:border-blue-400 cursor-pointer
              ${disabled ? "bg-gray-100 cursor-not-allowed opacity-70" : ""}
              ${!value ? "border-yellow-400 focus:ring-yellow-400 focus:border-yellow-400" : ""}
            `}
            >
                <option value="">Selecione uma opção.</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Menu;

//aqui as options dentro do menu viraram um array (map) que será personalizado no componente pai
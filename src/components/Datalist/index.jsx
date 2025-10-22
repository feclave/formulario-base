function Datalist({ id, name, type = "text", label, options = [], value, onChange }) { //onCHange é necessário para usar o useState e gravar a seleção
    const listId = `${id}-list`; //gera um id único para o datalist e evita conflitos

    return (
        <>
            {label && <label htmlFor={id}>{label}</label>}
            <input
                list={list}
                id={id}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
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
        </>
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
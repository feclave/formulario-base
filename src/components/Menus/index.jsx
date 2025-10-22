function Menu ({ id, name, label, options = [], value, onChange }) { //onChange para ser usado em um componente pai juntamente com useState
    return (

        <><label htmlFor={id}>Estado civil:</label>
            <select id={id} name={name}>
                <option value="">Selecione...</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </>
    );
}

export default Manu;

//aqui as options dentro do menu viraram um array (map) que será personalizado no componente pai
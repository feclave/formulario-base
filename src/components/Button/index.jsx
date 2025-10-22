function Button({ text, type, arialabel }) {

    return (
        <button type={type} aria-label={arialabel}>
            {text}
        </button>
    )
}

//type: submit, reset
export default Button
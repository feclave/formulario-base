function Button({ text, type = "button", ariaLabel, onClick, disabled = false }) {

    return (
        <button
            type={type}
            aria-label={ariaLabel}
            onClick={onClick}
            disabled={disabled}
            className={`
        px-6 py-2 rounded-lg font-semibold text-white transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${disabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 focus:ring-blue-400"
                }
      `}
        >
            {text}
        </button>
    )
}

//type: submit, reset
export default Button
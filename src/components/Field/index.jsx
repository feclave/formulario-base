function Field({ title, p, children }) {
    return (
        <fieldset className="border-2 border-blue-300 rounded-xl p-6 mb-6 bg-linear-to-b from-blue-50 to-white shadow-sm">
            <legend className="px-3 text-lg font-semibold text-blue-600 tracking-wide">{title}</legend>
            {p && <p className="text-sm text-gray-600 mb-4">{p}</p>}
            <div className="flex flex-col gap-4">{children}</div>
        </fieldset>
    )
}

export default Field
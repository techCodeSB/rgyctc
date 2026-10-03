function Field({ label, value, defaultValue, onChange, textarea, type = "text", className = "", key, name }) {
    return (
        <div className={className}>
            <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
            {textarea ? (
                <textarea
                    name={name}
                    key={key}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    rows={3}
                    className="w-full focus:border-violet-700 rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none resize-none "
                />
            ) : (
                <input
                    key={key}
                    name={name}
                    type={type}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    className="w-full focus:border-violet-700 rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-700 outline-none"
                />
            )}
        </div>
    );
}

export default Field;
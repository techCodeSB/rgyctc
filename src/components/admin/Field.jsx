function Field({ label, value, onChange, textarea, type = "text", className = "", key }) {
    return (
        <div className={className}>
            <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
            {textarea ? (
                <textarea
                    key={key}
                    value={value}
                    onChange={onChange}
                    rows={3}
                    className="w-full focus:border-violet-700 rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none resize-none "
                />
            ) : (
                <input
                    key={key}
                    type={type}
                    value={value}
                    onChange={onChange}
                    className="w-full focus:border-violet-700 rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-700 outline-none"
                />
            )}
        </div>
    );
}

export default Field;
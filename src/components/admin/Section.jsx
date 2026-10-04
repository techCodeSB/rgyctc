function Section({ title, children, last }) {
    return (
        <div className={`${last ? "" : "pb-1"}`}>
            <h2 className="text-lg font-semibold text-slate-700 mb-4 uppercase!">{title}</h2>
            <div className="space-y-4">{children}</div>
        </div>
    );
}

export default Section;
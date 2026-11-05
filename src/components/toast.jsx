"use client";
import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext(null);

const TYPES = {
    success: { icon: FaCheckCircle, bar: "bg-emerald-500", iconColor: "text-emerald-500" },
    error: { icon: FaExclamationCircle, bar: "bg-red-500", iconColor: "text-red-500" },
    warning: { icon: FaExclamationTriangle, bar: "bg-amber-500", iconColor: "text-amber-500" },
    info: { icon: FaInfoCircle, bar: "bg-blue-500", iconColor: "text-blue-500" },
};

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const toast = useCallback((message, type = "info", duration = 3000) => {
        const id = Date.now() + Math.random();
        setToasts((prev) => [...prev, { id, message, type, duration }]);
        setTimeout(() => removeToast(id), duration);
    }, [removeToast]);

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-80">
                {toasts.map((t) => (
                    <Toast key={t.id} {...t} onClose={() => removeToast(t.id)} />
                ))}
            </div>
        </ToastContext.Provider>
    );
}

function Toast({ message, type, duration, onClose }) {
    const [show, setShow] = useState(false);
    const [shrink, setShrink] = useState(false);
    const { icon: Icon, bar, iconColor } = TYPES[type] || TYPES.info;

    useEffect(() => {
        const raf = requestAnimationFrame(() => setShow(true));
        const t = setTimeout(() => setShrink(true), 50);
        return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    }, []);

    return (
        <div
            className={`relative border border-gray-300 bg-white rounded-xl shadow-lg overflow-hidden flex items-start gap-3 p-4 pr-8 transition-all duration-300 ${
                show ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
        >
            <span className={`absolute left-0 top-0 h-full w-1 ${bar}`} />
            <Icon size={20} className={`shrink-0 mt-0.5 ${iconColor}`} />
            <p className="text-sm text-slate-700 leading-snug">{message}</p>
            <button onClick={onClose} className="absolute top-3 right-3 text-slate-300 hover:text-slate-500">
                <FaTimes size={12} />
            </button>
            <span
                className={`absolute bottom-0 left-0 h-0.5 ${bar} transition-all ease-linear`}
                style={{ width: shrink ? "0%" : "100%", transitionDuration: `${duration}ms` }}
            />
        </div>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within a ToastProvider");
    return ctx;
}
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
    id: number;
    message: string;
    type: ToastType;
}

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    useEffect(() => {
        const handleToast = (e: Event) => {
            const customEvent = e as CustomEvent<{ msg: string; type: ToastType }>;
            const { msg, type } = customEvent.detail;
            const id = Date.now();
            setToasts((prev: Toast[]) => [...prev, { id, message: msg, type }]);
            setTimeout(() => {
                setToasts((prev: Toast[]) => prev.filter((t: Toast) => t.id !== id));
            }, 4000);
        };
        window.addEventListener('hs-toast', handleToast);
        return () => window.removeEventListener('hs-toast', handleToast);
    }, []);

    return (
        <>
            {children}
            <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 max-w-md w-full pointer-events-none">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, x: 100, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 100, scale: 0.9 }}
                            className="glass-card p-4 rounded-2xl flex items-center gap-4 shadow-3d-heavy pointer-events-auto border-l-4 border-l-[#C6A66B]"
                            style={{
                                borderLeftColor: toast.type === 'success' ? '#10b981' : toast.type === 'error' ? '#ef4444' : '#C6A66B'
                            }}
                        >
                            {toast.type === 'success' && <CheckCircle className="text-emerald-500 shrink-0" />}
                            {toast.type === 'error' && <AlertCircle className="text-red-500 shrink-0" />}
                            {toast.type === 'info' && <Info className="text-[#7796C9] shrink-0" />}

                            <p className="text-sm font-medium text-white/90">{toast.message}</p>

                            <button
                                onClick={() => setToasts((prev: Toast[]) => prev.filter((t: Toast) => t.id !== toast.id))}
                                className="ml-auto text-white/40 hover:text-white"
                            >
                                <X size={16} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </>
    );
};

// Global bridge for components to trigger toasts
export const toastBus = {
    success: (msg: string) => window.dispatchEvent(new CustomEvent('hs-toast', { detail: { msg, type: 'success' } })),
    error: (msg: string) => window.dispatchEvent(new CustomEvent('hs-toast', { detail: { msg, type: 'error' } })),
    info: (msg: string) => window.dispatchEvent(new CustomEvent('hs-toast', { detail: { msg, type: 'info' } })),
};


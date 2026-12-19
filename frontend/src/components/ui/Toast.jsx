import { useState, useEffect, useCallback } from 'react';
import { X, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const TOAST_LIMIT = 3;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, description, variant = 'default', duration = 5000 }) => {
    const id = Date.now().toString();
    const newToast = { id, title, description, variant };
    setToasts(prev => [...prev.slice(-TOAST_LIMIT + 1), newToast]);
    if (duration > 0) setTimeout(() => dismiss(id), duration);
    return id;
  }, []);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => {
    window.__TOAST__ = { toast, dismiss };
    return () => { delete window.__TOAST__; };
  }, [toast, dismiss]);

  const variants = {
    default: { bg: 'bg-primary-50', border: 'border-primary-100', icon: Info, iconColor: 'text-primary-600' },
    success: { bg: 'bg-availableBg', border: 'border-available/30', icon: CheckCircle2, iconColor: 'text-available' },
    error: { bg: 'bg-urgentBg', border: 'border-urgent/30', icon: AlertTriangle, iconColor: 'text-urgent' },
    warning: { bg: 'bg-accent-50', border: 'border-accent-100', icon: AlertTriangle, iconColor: 'text-accent-700' },
  };

  return (
    <>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => {
          const v = variants[t.variant];
          const Icon = v.icon;
          return (
            <div
              key={t.id}
              className={`
                pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-lg shadow-lg
                min-w-[280px] max-w-md animate-slide-in
                ${v.bg} ${v.border}
              `}
              role="alert"
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${v.iconColor}`} />
              <div className="flex-1 min-w-0">
                {t.title && <p className="font-medium text-textPrimary">{t.title}</p>}
                {t.description && <p className="text-sm text-textSecondary mt-0.5">{t.description}</p>}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="text-textSecondary hover:text-textPrimary transition-fast"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export const useToast = () => {
  const ctx = typeof window !== 'undefined' ? window.__TOAST__ : null;
  if (!ctx) return { toast: () => {}, dismiss: () => {} };
  return ctx;
};
import { AlertTriangle, X } from 'lucide-react';

export function ConflictBanner({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div
      className="mb-4 px-4 sm:px-6 lg:px-8 animate-slide-in"
      role="alert"
      aria-live="assertive"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start gap-3 p-4 bg-accent-50 border border-accent-100 rounded-lg">
          <AlertTriangle className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" />
          <p className="flex-1 text-sm text-accent-700 font-medium">{message}</p>
          <button
            onClick={onDismiss}
            className="text-accent-600 hover:text-accent-700 transition-fast p-1"
            aria-label="Dismiss conflict alert"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
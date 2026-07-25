import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* Toast Notification Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl p-4 shadow-frost border flex items-center justify-between transition-all transform translate-y-0 animate-bounce-subtle ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-300 text-errorRed'
                : toast.type === 'success'
                ? 'bg-cyan-50 border-brand-highlight text-brand-primary'
                : 'bg-iceSurface-raised border-iceSurface-muted text-slateText-primary'
            }`}
            role="alert"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-highlight animate-ping" />
              <span className="text-sm font-semibold">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slateText-muted hover:text-slateText-primary text-sm p-1 rounded focus-visible:ring-2 focus-visible:ring-brand-highlight"
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  return useContext(NotificationContext);
}

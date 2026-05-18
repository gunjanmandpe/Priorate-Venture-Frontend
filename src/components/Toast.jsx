import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const Toast = ({ toasts }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast toast-${toast.type}`}
        >
          {toast.type === "success" && <CheckCircle2 size={16} style={{ color: "#10b981" }} />}
          {toast.type === "error" && <AlertCircle size={16} style={{ color: "#ef4444" }} />}
          {toast.type === "info" && <Info size={16} style={{ color: "var(--primary)" }} />}
          <span className="toast-message">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Toast;

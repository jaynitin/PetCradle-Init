import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const baseClass =
  "w-full bg-white border-2 border-bark px-3 py-2.5 text-sm font-body text-bark placeholder:text-muted focus:outline-none focus:border-amber focus:shadow-hard-amber transition-all duration-100";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-body font-medium text-bark uppercase tracking-widest">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={[baseClass, error ? "border-terracotta" : "", className].join(" ")}
          {...props}
        />
        {error && (
          <span className="text-xs text-terracotta font-body">{error}</span>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-body font-medium text-bark uppercase tracking-widest">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={[baseClass, "resize-none", error ? "border-terracotta" : "", className].join(" ")}
          {...props}
        />
        {error && (
          <span className="text-xs text-terracotta font-body">{error}</span>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export default Input;

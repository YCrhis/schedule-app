
import { TextareaHTMLAttributes } from "react";

interface UITextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export default function UITextArea({
  label,
  error,
  helperText,
  containerClassName = "",
  className = "",
  id,
  ...props
}: UITextAreaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className={`w-full space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-gray-700 dark:text-gray-200"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <textarea
        id={textareaId}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
        }
        className={`
          min-h-28 w-full resize-y rounded-xl border bg-white
          px-3 py-3 text-sm text-gray-900 placeholder:text-gray-400
          outline-none transition-all duration-200
          dark:bg-[#17151c] dark:text-gray-100 dark:placeholder:text-gray-500
          ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 dark:border-red-500/60"
              : "border-gray-200 hover:border-gray-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:hover:border-white/20 dark:focus:border-violet-400"
          }
          disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60 dark:disabled:bg-white/[0.03]
          ${className}
        `}
        {...props}
      />

      {error ? (
        <p id={`${textareaId}-error`} className="text-xs text-red-500">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${textareaId}-helper`} className="text-xs text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

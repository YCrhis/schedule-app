import { SelectHTMLAttributes, useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface UISelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface UISelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  error?: string;
  helperText?: string;
  options: UISelectOption[];
  placeholder?: string;
  containerClassName?: string;
}

export default function UISelect({
  label,
  error,
  helperText,
  options,
  placeholder = "Select an option",
  containerClassName = "",
  className = "",
  id,
  disabled,
  onFocus,
  onBlur,
  ...props
}: UISelectProps) {
  const [focused, setFocused] = useState(false);
  const generatedId = useId();
  const selectId = id ?? props.name ?? generatedId;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  return (
    <div className={`w-full space-y-2 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className={`
            block text-sm font-medium transition-colors duration-200
            ${
              error
                ? "text-red-500"
                : focused
                  ? "text-violet-600 dark:text-violet-400"
                  : "text-gray-700 dark:text-gray-300"
            }
          `}
        >
          {label}
          {props.required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`group relative flex h-[50px] items-center overflow-hidden rounded-xl border border-zinc-600! transition-all duration-200
          ${
            disabled
              ? "cursor-not-allowed border-gray-200 bg-gray-100 opacity-60 dark:border-white/5 dark:bg-white/[0.02]"
              : error
                ? "border-red-400/70 bg-red-50/70 shadow-[0_0_0_3px_rgba(239,68,68,0.08)] dark:border-red-500/50 dark:bg-red-500/5"
                : focused
                  ? "border-violet-500 bg-white shadow-[0_0_0_3px_rgba(139,92,246,0.12)] dark:border-violet-400 dark:bg-[#1b1724] dark:shadow-[0_0_0_3px_rgba(139,92,246,0.16)]"
                  : "border-gray-700 bg-white/80 hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-500/40"
          }
        `}
      >
        <select
          {...props}
          id={selectId}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={
            error ? errorId : helperText ? helperId : undefined
          }
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          className={`h-full w-full min-w-0 appearance-none bg-transparent px-4 pr-12 text-sm text-gray-900 outline-none dark:text-gray-100 disabled:cursor-not-allowed ${className}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
            focused
              ? "text-violet-600 dark:text-violet-400"
              : error
                ? "text-red-400"
                : "text-gray-400 dark:text-gray-500"
          }`}
        />
      </div>

      {(error || helperText) && (
        <div className="flex items-start gap-1.5">
          {error && (
            <>
              <svg
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11a.75.75 0 011.5 0v4a.75.75 0 01-1.5 0V7zm.75 7.5a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
              <p id={errorId} className="text-xs text-red-500">
                {error}
              </p>
            </>
          )}

          {!error && helperText && (
            <p
              id={helperId}
              className="text-xs text-gray-500 dark:text-gray-400"
            >
              {helperText}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

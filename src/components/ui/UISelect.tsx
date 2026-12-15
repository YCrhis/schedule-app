
import { SelectHTMLAttributes } from "react";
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
  ...props
}: UISelectProps) {
  const selectId = id ?? props.name;

  return (
    <div className={`w-full space-y-1.5 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-gray-700 dark:text-gray-200"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined
          }
          className={`
            h-11 w-full appearance-none rounded-xl border bg-white
            px-3 pr-10 text-sm text-gray-900 outline-none
            transition-all duration-200
            dark:bg-[#17151c] dark:text-gray-100
            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 dark:border-red-500/60"
                : "border-gray-200 hover:border-gray-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:hover:border-white/20 dark:focus:border-violet-400"
            }
            disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60 dark:disabled:bg-white/[0.03]
            ${className}
          `}
          {...props}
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
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>

      {error ? (
        <p id={`${selectId}-error`} className="text-xs text-red-500">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${selectId}-helper`} className="text-xs text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"
import { Warning } from "@phosphor-icons/react"

const inputGroupVariants = cva(
  "flex flex-col gap-1 w-full relative",
  {
    variants: {
      state: {
        default: "",
        error: "",
      }
    },
    defaultVariants: {
      state: "default",
    }
  }
)

const inputFieldVariants = cva(
  "flex h-12 w-full rounded-lg border text-md items-center bg-white file:border-0 file:bg-transparent file:text-sm file:font-medium transition-colors focus-within:ring-1 overflow-hidden",
  {
    variants: {
      state: {
        default: "border-gray-300 text-gray-600 focus-within:border-blue-base focus-within:ring-blue-base",
        error: "border-danger text-gray-600 focus-within:border-danger focus-within:ring-danger",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
)

const labelVariants = cva(
  "text-xs font-semibold uppercase transition-colors tracking-wide",
  {
    variants: {
      state: {
        default: "text-gray-400 peer-focus-visible:text-blue-base",
        error: "text-danger",
      }
    },
    defaultVariants: {
      state: "default",
    }
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  error?: string;
  prefix?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, prefix, ...props }, ref) => {
    const inputState = error ? "error" : "default"

    return (
      <div className={cn(inputGroupVariants({ state: inputState }), className)}>
        {label && (
          <label className={cn(labelVariants({ state: inputState }))}>
            {label}
          </label>
        )}
        <div className={cn(inputFieldVariants({ state: inputState }), "peer")}>
          {prefix && (
            <span className="flex items-center pl-4 py-4 pr-.5 text-gray-400 select-none bg-transparent h-fit text-md">
              {prefix}
            </span>
          )}
          <input
            type={type}
            className={cn(
              "flex-1 h-fit w-full bg-transparent focus:outline-none placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50 text-md",
              prefix ? "p-4 pl-0" : "p-4"
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <div className="flex items-center gap-1 text-danger text-sm mt-1">
            <Warning size={16} weight="regular" />
            <span>{error}</span>
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }

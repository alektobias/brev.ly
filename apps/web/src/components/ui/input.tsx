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
  "flex h-12 w-full rounded-lg border text-md p-4 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
  {
    variants: {
      state: {
        default: "border-gray-300 text-gray-600 focus-visible:border-blue-base focus-visible:ring-1 focus-visible:ring-blue-base",
        error: "border-danger text-gray-600 focus-visible:border-danger focus-visible:ring-1 focus-visible:ring-danger",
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
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    const inputState = error ? "error" : "default"

    return (
      <div className={cn(inputGroupVariants({ state: inputState }), className)}>
        {label && (
          <label className={cn(labelVariants({ state: inputState }))}>
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(inputFieldVariants({ state: inputState }), "peer")}
          ref={ref}
          {...props}
        />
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

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const iconButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-base disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        secondary:
          "bg-gray-200 text-gray-600 border border-transparent hover:border-blue-base",
      },
      size: {
        default: "h-8 w-8 text-md",
        sm: "h-6 w-6 text-sm",
        lg: "h-10 w-10 text-lg",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "default",
    },
  }
)

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof iconButtonVariants> { }

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(iconButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
IconButton.displayName = "IconButton"

// eslint-disable-next-line react-refresh/only-export-components
export { IconButton, iconButtonVariants }

import { type ComponentPropsWithoutRef, forwardRef } from "react"

export type ButtonProps = ComponentPropsWithoutRef<"button">

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...props }, ref) => {
    return (
      <button type="button" className="border bg-red-400" {...props} ref={ref}>
        {children}
      </button>
    )
  },
)

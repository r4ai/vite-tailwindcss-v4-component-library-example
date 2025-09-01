import { type ComponentPropsWithoutRef, forwardRef } from "react"

export type ButtonProps = ComponentPropsWithoutRef<"button">

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...props }, ref) => {
    return (
      <button
        type="button"
        className="rounded-xl border px-2 py-1 transition hover:bg-muted"
        {...props}
        ref={ref}
      >
        {children}
      </button>
    )
  },
)

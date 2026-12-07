import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Every size keeps a 44px hit area on touch screens (WCAG 2.5.5 target size).
// Compact sizes only shrink on fine pointers (mouse/trackpad).
const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border border-transparent font-semibold whitespace-nowrap transition-[transform,background-color,color,box-shadow] duration-150 outline-none select-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper hover:bg-ink-2",
        ember: "bg-ember text-paper hover:bg-ember/90",
        outline: "border-rule-strong bg-transparent text-ink hover:border-ink hover:bg-card",
        secondary: "bg-sunk text-ink hover:bg-[#e2d9c9]",
        ghost: "text-ink hover:bg-sunk",
        destructive: "bg-danger/10 text-danger hover:bg-danger/15",
        link: "rounded-md text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink",
      },
      size: {
        default: "h-11 gap-2 px-5 text-[0.95rem]",
        lg: "h-14 gap-2.5 px-7 text-base",
        sm: "h-11 gap-1.5 px-4 text-sm pointer-fine:h-9",
        xs: "h-11 gap-1 px-3 text-xs pointer-fine:h-7",
        icon: "size-11",
        "icon-sm": "size-11 pointer-fine:size-9",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

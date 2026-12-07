import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Every size keeps a 44px hit area on touch screens (WCAG 2.5.5 target size).
// Compact sizes only shrink on fine pointers (mouse/trackpad).
const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border border-transparent font-semibold whitespace-nowrap transition-[transform,background-color,color,box-shadow] duration-150 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: "bg-lime text-bg hover:bg-lime-press shadow-[0_0_0_0_var(--lime)] hover:shadow-[0_8px_30px_-8px_rgb(200_255_46/0.55)]",
        purple: "bg-purple-deep text-white hover:bg-purple-deep/85",
        outline: "border-line-strong bg-transparent text-foreground hover:bg-surface-2",
        secondary: "bg-surface-2 text-foreground hover:bg-surface-3",
        ghost: "text-foreground hover:bg-surface-2",
        destructive: "bg-danger/15 text-danger hover:bg-danger/25",
        link: "rounded-md text-lime underline-offset-4 hover:underline",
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

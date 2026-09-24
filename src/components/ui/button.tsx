import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#345030] text-white hover:bg-[#719363] transition-colors",
        outline:
          "border border-slate-300 bg-background hover:bg-[#719363] hover:text-white hover:border-[#719363] transition-colors",
        secondary:
          "bg-[#719363] text-white hover:bg-[#345030] transition-colors",
        ghost:
          "hover:bg-[#719363] hover:text-white transition-colors",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-[#345030] underline-offset-4 hover:underline hover:text-[#719363]",
      },
      size: {
        default:
          "h-11 gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg",
        xs: "h-7.5 gap-1 rounded-md px-2.5 py-1 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-13.5 gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold rounded-xl [&_svg:not([class*='size-'])]:size-5",
        icon: "size-11",
        "icon-xs": "size-7.5 rounded-md",
        "icon-sm": "size-9 rounded-lg",
        "icon-lg": "size-13.5 rounded-xl",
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
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

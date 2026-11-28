import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { isValidElement } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding font-label font-semibold whitespace-nowrap transition-colors duration-150 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "min-h-11 bg-primary px-5 py-2.5 text-primary-foreground hover:bg-[#0F4C5C]",

        success:
          "min-h-11 bg-success px-5 py-2.5 text-success-foreground hover:bg-[#175F56]",

        secondary:
          "min-h-11 bg-secondary px-5 py-2.5 text-secondary-foreground hover:bg-[#7F3B26]",

        outline:
          "min-h-11 border-border bg-card px-5 py-2.5 text-foreground hover:bg-accent",

        ghost:
          "min-h-11 px-4 py-2.5 text-foreground hover:bg-accent",

        destructive:
          "min-h-11 bg-destructive px-5 py-2.5 text-destructive-foreground hover:bg-destructive/90",

        link:
          "min-h-11 px-2 text-primary underline-offset-4 hover:underline",
      },

      size: {
        default: "",

        xs: "min-h-11 gap-1 px-3 py-2 text-label-md",

        sm: "min-h-11 px-4 py-2 text-label-md",

        lg: "min-h-12 px-6 py-3 text-label-lg",

        icon: "size-11 p-0",
        "icon-xs": "size-11 p-0",
        "icon-sm": "size-11 p-0",
        "icon-lg": "size-12 p-0",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants>) {
  // O Base UI espera um <button> nativo por padrão. Quando usamos `render`
  // com <a>/<Link>, desligamos essa expectativa para não quebrar a semântica.
  const renderedTag = isValidElement(render) ? render.type : null;
  const nativeButton =
    render === undefined ||
    renderedTag === "button" ||
    (typeof renderedTag === "string" && renderedTag === "button");

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={nativeButton}
      render={render}
      className={cn(
        buttonVariants({
          variant,
          size,
          className,
        }),
      )}
      {...props}
    />
  );
}

export { Button };

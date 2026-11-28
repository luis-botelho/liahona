import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { isValidElement } from "react";

import { cn } from "@/lib/utils";

/** Botões do site novo: 48px, raio 9px e hover com leve elevação. */
const buttonVariants = cva(
  "button inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "button-dark",
        success: "bg-[#1e7a6e] px-5 text-white hover:bg-[#175f56]",
        secondary: "bg-[#97472e] px-5 text-white hover:bg-[#7f3b26]",
        outline: "button-outline",
        ghost: "min-h-10 px-3 text-[#294349] hover:bg-[#f5f1ea]",
        destructive: "bg-[#ba1a1a] px-5 text-white hover:bg-[#9d1616]",
        link: "min-h-10 px-1 text-[#34636a] underline-offset-4 hover:underline",
      },
      size: {
        default: "",
        xs: "button-small",
        sm: "button-small",
        lg: "min-h-[54px] px-6 text-[14px]",
        icon: "size-10 p-0",
        "icon-xs": "size-8 p-0",
        "icon-sm": "size-9 p-0",
        "icon-lg": "size-11 p-0",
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
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };

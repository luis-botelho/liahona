import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/lib/utils";

function Input({
  className,
  ...props
}: InputPrimitive.Props) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "h-[37px] w-full min-w-0 rounded-[7px] border border-[#e5e5de] bg-[#fffefa] px-2.5 font-body text-[11px] text-[#29474b] placeholder:text-[#a2aaa3] focus-visible:border-[#9fc4b5] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9fc4b5] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

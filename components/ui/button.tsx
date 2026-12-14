import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b99850] disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "bg-[#1d1c19] text-white hover:bg-[#a8843d] hover:shadow-[0_8px_24px_rgba(168,132,61,.2)]",
      outline: "border border-[#d6d0c4] bg-transparent text-[#26241f] hover:border-[#aa8e56] hover:bg-white",
      ghost: "text-[#26241f] hover:bg-[#f1eee8]",
    },
    size: { default: "h-12 px-6 text-sm", sm: "h-10 px-4 text-xs", icon: "h-10 w-10" },
  },
  defaultVariants: { variant: "default", size: "default" },
});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

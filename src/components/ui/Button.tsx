"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "sage";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
}

const variants = {
  primary:
    "bg-amber text-white border-2 border-bark shadow-hard hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2C1A0E] active:translate-y-0 active:shadow-hard",
  secondary:
    "bg-white text-bark border-2 border-bark shadow-hard hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2C1A0E] active:translate-y-0 active:shadow-hard",
  ghost:
    "bg-transparent text-bark border-2 border-bark hover:bg-sand active:bg-sand",
  danger:
    "bg-terracotta text-white border-2 border-bark shadow-hard hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2C1A0E] active:translate-y-0 active:shadow-hard",
  sage: "bg-sage text-white border-2 border-bark shadow-hard hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2C1A0E] active:translate-y-0 active:shadow-hard",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      children,
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={[
          "font-body font-medium tracking-wide transition-all duration-100 cursor-pointer select-none",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-hard",
          variants[variant],
          sizes[size],
          className,
        ].join(" ")}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Loading…
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;

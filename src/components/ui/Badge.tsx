import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "verified" | "pending" | "amber" | "sage" | "terra" | "muted" | "premium" | "featured" | "basic";
  className?: string;
}

const variants = {
  verified: "bg-sage text-white border border-bark",
  pending: "bg-sand text-muted border border-muted",
  amber: "bg-amber text-white border border-bark",
  sage: "bg-sage text-white border border-bark",
  terra: "bg-terracotta text-white border border-bark",
  muted: "bg-sand text-muted border border-sand",
  premium: "bg-bark text-amber border border-bark",
  featured: "bg-amber text-white border border-bark",
  basic: "bg-sand text-bark border border-bark",
};

export default function Badge({ children, variant = "muted", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-body font-medium tracking-wide",
        variants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

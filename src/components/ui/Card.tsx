import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  shadow?: "hard" | "amber" | "sand" | "sage" | "terra" | "none";
  padding?: "none" | "sm" | "md" | "lg";
}

const shadows = {
  hard: "shadow-hard",
  amber: "shadow-hard-amber",
  sand: "shadow-hard-sand",
  sage: "shadow-hard-sage",
  terra: "shadow-hard-terra",
  none: "",
};

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-7",
};

export default function Card({
  children,
  className = "",
  shadow = "hard",
  padding = "md",
}: CardProps) {
  return (
    <div
      className={[
        "bg-white border-2 border-bark",
        shadows[shadow],
        paddings[padding],
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

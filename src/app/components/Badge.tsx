import React, { ReactNode } from "react";

type BadgeVariant =
  | "black"
  | "dark"
  | "gray"
  | "light"
  | "yellow"
  | "orange"
  | "red"
  | "teal";

const variantStyles: Record<BadgeVariant, string> = {
  black: "bg-brand-black text-white",
  dark: "bg-brand-dark text-white",
  gray: "bg-brand-gray text-white",
  light: "bg-brand-light text-brand-black",
  yellow: "bg-brand-yellow text-brand-black",
  orange: "bg-brand-orange text-white",
  red: "bg-brand-red text-white",
  teal: "bg-brand-teal text-white",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  text?: string;
  children?: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const Badge = ({
  text,
  children,
  variant = "light",
  className = "",
  ...props
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${variantStyles[variant]} ${className}`.trim()}
      {...props}
    >
      {children ?? text}
    </span>
  );
};

export default Badge;
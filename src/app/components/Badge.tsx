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
      className={`badge badge-${variant} ${className}`.trim()}
      {...props}
    >
      {children ?? text}
    </span>
  );
};

export default Badge;
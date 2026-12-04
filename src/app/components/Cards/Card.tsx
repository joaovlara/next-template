import React, { ReactNode } from "react";

type CardVariant =
  | "black"
  | "dark"
  | "gray"
  | "light"
  | "yellow"
  | "orange"
  | "red"
  | "teal";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  variant?: CardVariant;
}

const Card = ({
  children,
  className = "",
  variant = "light",
  ...props
}: CardProps) => {
  return (
    <div
      className={`card card-${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
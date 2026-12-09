"use client";

import React from "react";
import { SemanticTag } from "@lib/motion";

// Tags tipográficas mais comuns para textos e títulos
type TextTag = Extract<
  SemanticTag,
  "h1" | "h2" | "h3" | "h4" | "p" | "span" | "blockquote" | "li"
>;

type HighlightTag = "span" | "mark" | "strong" | "em";

type TextProps<T extends TextTag = "p"> = {
  as?: T;
  children: string;
  highlightClassName?: string;
  highlightAs?: HighlightTag;
} & Omit<React.ComponentPropsWithoutRef<T>, "children">;

export function Text<T extends TextTag = "p">({
  as,
  children,
  highlightClassName = "text-red-500 font-semibold",
  highlightAs = "span",
  className,
  ...props
}: TextProps<T>) {
  const Component = (as || "p") as React.ElementType;
  const HighlightComponent = highlightAs as React.ElementType;

  const parts = children.split(/\*(.*?)\*/g);

  return (
    <Component className={className} {...props}>
      {parts.map((part, index) => {
        if (!part) return null;
        const isHighlighted = index % 2 === 1;
        if (isHighlighted) {
          return (
            <HighlightComponent key={index} className={highlightClassName}>
              {part}
            </HighlightComponent>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </Component>
  );
}

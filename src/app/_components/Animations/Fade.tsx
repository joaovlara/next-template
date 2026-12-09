"use client";

import React from "react";
import {
  FadeDirection,
  getFadeVariants,
  motionTags,
  PolymorphicMotionProps,
  SemanticTag,
} from "@lib/motion";

interface FadeOwnProps {
  direction?: FadeDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  trigger?: "inView" | "mount";
  once?: boolean;
  viewportMargin?: string;
}

export type FadeProps<T extends SemanticTag = "div"> = PolymorphicMotionProps<
  T,
  FadeOwnProps
>;

export function Fade<T extends SemanticTag = "div">({
  as,
  children,
  direction = "up",
  distance = 24,
  duration = 0.5,
  delay = 0,
  trigger = "inView",
  once = true,
  viewportMargin = "-50px",
  className,
  ...props
}: FadeProps<T>) {
  const Component = motionTags[as || "div"] as React.ElementType;

  const variants = getFadeVariants({ direction, distance, duration, delay });

  const triggerProps =
    trigger === "mount"
      ? { animate: "visible" }
      : { whileInView: "visible", viewport: { once, margin: viewportMargin } };

  return (
    <Component
      variants={variants}
      initial="hidden"
      {...triggerProps}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

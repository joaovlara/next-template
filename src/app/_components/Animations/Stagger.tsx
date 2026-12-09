"use client";

import React from "react";
import {
  FadeDirection,
  getFadeVariants,
  getStaggerVariants,
  motionTags,
  PolymorphicMotionProps,
  SemanticTag,
} from "@lib/motion";

// --- STAGGER GROUP ---

interface StaggerGroupOwnProps {
  staggerDelay?: number;
  initialDelay?: number;
  trigger?: "inView" | "mount";
  once?: boolean;
  viewportMargin?: string;
}

export type StaggerGroupProps<T extends SemanticTag = "div"> =
  PolymorphicMotionProps<T, StaggerGroupOwnProps>;

export function StaggerGroup<T extends SemanticTag = "div">({
  as,
  children,
  staggerDelay = 0.1,
  initialDelay = 0,
  trigger = "inView",
  once = true,
  viewportMargin = "-50px",
  className,
  ...props
}: StaggerGroupProps<T>) {
  const Component = motionTags[as || "div"] as React.ElementType;

  const variants = getStaggerVariants({ staggerDelay, initialDelay });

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

// --- STAGGER ITEM ---

interface StaggerItemOwnProps {
  direction?: FadeDirection;
  distance?: number;
  duration?: number;
}

export type StaggerItemProps<T extends SemanticTag = "div"> =
  PolymorphicMotionProps<T, StaggerItemOwnProps>;

export function StaggerItem<T extends SemanticTag = "div">({
  as,
  children,
  direction = "up",
  distance = 20,
  duration = 0.5,
  className,
  ...props
}: StaggerItemProps<T>) {
  const Component = motionTags[as || "div"] as React.ElementType;

  const variants = getFadeVariants({ direction, distance, duration });

  return (
    <Component variants={variants} className={className} {...props}>
      {children}
    </Component>
  );
}
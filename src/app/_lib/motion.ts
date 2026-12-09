"use client";

import { motion, Variants, HTMLMotionProps } from "motion/react";

export type FadeDirection = "up" | "down" | "left" | "right" | "none";

export const defaultEasing = [0.25, 0.1, 0.25, 1] as const;

interface FadeOptions {
  direction?: FadeDirection;
  distance?: number;
  duration?: number;
  delay?: number;
}

export function getFadeVariants({
  direction = "up",
  distance = 24,
  duration = 0.5,
  delay = 0,
}: FadeOptions = {}): Variants {
  const offsets: Record<FadeDirection, { x: number; y: number }> = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  return {
    hidden: {
      opacity: 0,
      ...offsets[direction],
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: defaultEasing,
      },
    },
  };
}

interface StaggerOptions {
  staggerDelay?: number;
  initialDelay?: number;
}

export function getStaggerVariants({
  staggerDelay = 0.1,
  initialDelay = 0,
}: StaggerOptions = {}): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  };
}

// --- TAGS SEMÂNTICAS & TIPAGEM POLIMÓRFICA ---

export const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  main: motion.main,
  nav: motion.nav,
  aside: motion.aside,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  figure: motion.figure,
  blockquote: motion.blockquote,
} as const;

export type SemanticTag = keyof typeof motionTags;

export type PolymorphicMotionProps<
  T extends SemanticTag,
  OwnProps = object
> = OwnProps & {
  as?: T;
} & Omit<HTMLMotionProps<T>, "variants" | "initial" | "animate" | "whileInView">;
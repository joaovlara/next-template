"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface FadeXProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  direction?: "left" | "right"; // De qual lado o elemento entra (padrão: left)
  delay?: number;               // Atraso em segundos
  duration?: number;            // Duração da animação
  xOffset?: number;             // Distância inicial na horizontal (padrão: 50px)
  once?: boolean;               // Se deve animar apenas uma vez ao entrar na tela
  className?: string;
}

export function FadeX({
  children,
  direction = "left",
  delay = 0.3,
  duration = 0.6,
  xOffset = 50,
  once = true,
  className = "",
  ...props
}: FadeXProps) {
  // Se vem da esquerda, começa negativo (-xOffset); se vem da direita, positivo (+xOffset)
  const initialX = direction === "left" ? -xOffset : xOffset;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once }}
      transition={{
        duration,
        delay,
        ease: "easeOut",
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
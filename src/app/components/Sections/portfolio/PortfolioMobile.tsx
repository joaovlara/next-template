"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioItem } from "@/src/app/types/types";
import { PortfolioCard } from "../../Cards/PortfolioCard";
import { StaggerContainer, StaggerItem } from "../../Animations/Stagger";

interface PortfolioMobileProps {
  items: PortfolioItem[];
}

export function PortfolioMobile({ items }: PortfolioMobileProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <StaggerContainer staggerDelay={0.3} className="md:hidden flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <StaggerItem key={item.id}>
            <motion.button
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              animate={{ height: isOpen ? 320 : 64 }} // h-80 (320px) aberto | h-16 (64px) fechado
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`relative w-full rounded-2xl overflow-hidden text-left shadow-sm transition-colors ${
                isOpen ? "bg-black" : "bg-white hover:bg-zinc-50"
              }`}
            >
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <PortfolioCard item={item} className="w-full h-full" />
                    {/* Gradiente sutil para manter o título legível embaixo */}
                    <div className="absolute inset-0 pointer-events-none" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Container do Título: meio-start (fechado) -> embaixo-start (aberto) */}
              <div
                className={`relative z-10 w-full h-full px-4 py-4 flex justify-start ${
                  isOpen ? "items-end" : "items-center"
                }`}
              >
                <motion.h3
                  layout
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={`font-bold text-base leading-tight ${
                    isOpen ? "text-white" : "text-zinc-800"
                  }`}
                >
                  {item.title}
                </motion.h3>
              </div>
            </motion.button>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
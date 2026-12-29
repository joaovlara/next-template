"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";
import { PortfolioItem } from "@/src/app/types/types";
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
    <StaggerContainer staggerDelay={0.15} className="portfolio-mobile-list">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <StaggerItem key={item.id}>
            <motion.div
              role="button"
              tabIndex={0}
              onClick={() => toggleItem(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(index);
                }
              }}
              aria-expanded={isOpen}
              animate={{ height: isOpen ? 320 : 64 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`portfolio-mobile-item group ${
                isOpen
                  ? "bg-brand-black"
                  : "bg-brand-light hover:bg-brand-light/90"
              }`}
            >
              {/* Botão superior direito (Expandir / Fechar) */}
              <div className="absolute top-4 right-4 z-20">
                {isOpen ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleItem(index);
                    }}
                    aria-label={`Fechar ${item.title}`}
                    className="portfolio-action-btn h-8 w-8 bg-brand-red text-brand-light hover:bg-brand-light hover:text-brand-black"
                  >
                    <FiX className="text-base" />
                  </button>
                ) : (
                  <span className="portfolio-action-btn h-8 w-8 bg-brand-black text-brand-light group-hover:scale-110 group-hover:bg-brand-yellow group-hover:text-brand-black">
                    <FiMaximize2 className="text-sm" />
                  </span>
                )}
              </div>

              {/* Imagem de fundo e overlay sólido quando aberto */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-brand-black/70" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Conteúdo */}
              <div
                className={`relative z-10 w-full h-full px-5 py-4 flex ${
                  isOpen ? "flex-col justify-end gap-3" : "items-center pr-14"
                }`}
              >
                {isOpen ? (
                  <div className="space-y-1.5">
                    {item.category && (
                      <span className="pill-tag bg-brand-yellow text-brand-black py-0.5 px-2.5 text-[10px]">
                        {item.category}
                      </span>
                    )}

                    <motion.h3
                      layout="position"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="font-bakbak uppercase tracking-tight leading-none text-3xl text-brand-light"
                    >
                      {item.title}
                    </motion.h3>
                  </div>
                ) : (
                  <motion.h3
                    layout="position"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="font-bakbak uppercase tracking-tight leading-none truncate text-2xl text-brand-black"
                  >
                    {item.title}
                  </motion.h3>
                )}

                {/* Descrição e botão */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, delay: 0.08 }}
                      className="flex flex-col gap-3"
                    >
                      {item.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-brand-gray">
                          {item.description}
                        </p>
                      )}

                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Abrir ${item.title} em nova aba`}
                        className="pill-tag self-end gap-2 bg-brand-yellow px-4 py-2 text-xs text-brand-black hover:bg-brand-light"
                      >
                        Ver projeto
                        <FiExternalLink className="text-sm" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}

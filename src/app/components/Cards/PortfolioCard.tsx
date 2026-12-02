"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMaximize2, FiX, FiExternalLink } from "react-icons/fi";
import { PortfolioItem } from "../../types/types";

interface PortfolioCardProps {
  item: PortfolioItem;
  isExpanded: boolean;
  isShrunk?: boolean;
  onToggle: () => void;
  style?: React.CSSProperties;
  className?: string;
}

export function PortfolioCard({
  item,
  isExpanded,
  isShrunk = false,
  onToggle,
  style,
  className = "",
}: PortfolioCardProps) {
  return (
    <motion.article
      layout
      data-portfolio-card
      style={style}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`bento-card group relative block overflow-hidden rounded-2xl p-0 text-left select-none cursor-pointer ${
        isExpanded ? "z-20" : ""
      } ${className}`}
    >
      {/* Imagem de fundo */}
      <img
        src={item.image}
        alt={item.title}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out ${
          isExpanded ? "scale-105" : "group-hover:scale-110"
        }`}
      />

      {/* Overlay sólido uniforme */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          isExpanded
            ? "bg-brand-black/80"
            : isShrunk
              ? "bg-brand-black/60 group-hover:bg-brand-black/50"
              : "bg-brand-black/45 group-hover:bg-brand-black/55"
        }`}
      />

      {/* Botão superior direito (Expandir / Fechar) */}
      <div className="absolute top-4 right-4 z-20">
        {isExpanded ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            aria-label={`Fechar ${item.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-brand-light hover:bg-brand-light hover:text-brand-black"
          >
            <FiX className="text-lg" />
          </button>
        ) : (
          <span
            className={`flex items-center justify-center rounded-full bg-brand-black/60 text-brand-light backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-yellow group-hover:text-brand-black ${
              isShrunk ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            <FiMaximize2 className="text-sm" />
          </span>
        )}
      </div>

      {/* Conteúdo frontal */}
      <motion.div
        layout="position"
        className={`relative z-10 flex h-full flex-col justify-end text-brand-light ${
          isShrunk ? "p-4" : "p-6 md:p-7"
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          {item.category && (
            <span className="truncate rounded-full bg-brand-yellow px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-black">
              {item.category}
            </span>
          )}
          {!isShrunk && (
            <span className="text-xs uppercase tracking-wider text-brand-light/80">
              {item.label}
            </span>
          )}
        </div>

        <h3
          className={`font-bakbak uppercase tracking-tight leading-none ${
            isExpanded
              ? "text-3xl md:text-4xl"
              : isShrunk
                ? "text-xl"
                : "text-2xl md:text-3xl"
          }`}
        >
          {item.title}
        </h3>

        {/* Detalhes e botão de redirecionamento no card expandido */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3">
                <p className="text-sm md:text-base font-normal leading-relaxed text-brand-gray">
                  {item.description ??
                    "Detalhes completos do projeto, escopo operacional e resultados alcançados."}
                </p>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Abrir ${item.title} em nova aba`}
                  className="inline-flex shrink-0 items-center gap-2 self-start sm:self-end rounded-full bg-brand-yellow px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-black hover:bg-brand-light"
                >
                  Ver projeto
                  <FiExternalLink className="text-sm" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.article>
  );
}

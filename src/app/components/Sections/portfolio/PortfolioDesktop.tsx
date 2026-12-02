"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { PortfolioItem } from "../../../types/types";
import { PortfolioCard } from "../../Cards/PortfolioCard";
import { StaggerContainer, StaggerItem } from "../../Animations/Stagger";

interface PortfolioDesktopProps {
  items: PortfolioItem[];
}

interface ItemWithSpan {
  item: PortfolioItem;
  defaultCols: number;
}

function parseColSpan(desktopSpan: string): number {
  const match = desktopSpan.match(/col-span-(\d+)/);
  return match ? Number(match[1]) : 4;
}

export function PortfolioDesktop({ items }: PortfolioDesktopProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Agrupa os itens em linhas de 12 colunas preservando a ordem original
  const rows = useMemo(() => {
    const grouped: ItemWithSpan[][] = [];
    let currentRow: ItemWithSpan[] = [];
    let currentSum = 0;

    items.forEach((item) => {
      const cols = parseColSpan(item.desktopSpan);
      if (currentSum + cols > 12 && currentRow.length > 0) {
        grouped.push(currentRow);
        currentRow = [];
        currentSum = 0;
      }
      currentRow.push({ item, defaultCols: cols });
      currentSum += cols;
    });

    if (currentRow.length > 0) {
      grouped.push(currentRow);
    }

    return grouped;
  }, [items]);

  useEffect(() => {
    if (expandedId === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedId(null);
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-portfolio-card]")) {
        setExpandedId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [expandedId]);

  const handleSelectCard = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Altura fixa do Bento Grid (260px por linha + 16px de gap)
  const fixedGridHeight = rows.length * 260 + Math.max(0, rows.length - 1) * 16;

  return (
    <LayoutGroup>
      <div
        style={{ height: `${fixedGridHeight}px` }}
        className="hidden md:block w-full"
      >
        <StaggerContainer className="flex flex-col gap-4 w-full h-full">
          {rows.map((row, rowIndex) => {
            const activeInRow = row.find(
              (entry) => entry.item.id === expandedId,
            );
            const hasAnyExpanded = expandedId !== null;

            // Linha ativa ganha altura vertical; linha inativa encolhe dentro da altura fixa
            const rowFlexGrow = !hasAnyExpanded ? 1 : activeInRow ? 1.45 : 0.55;

            return (
              <motion.div
                key={rowIndex}
                layout
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                style={{ flexGrow: rowFlexGrow, flexBasis: 0 }}
                className="flex gap-4 w-full min-h-0"
              >
                {row.map(({ item, defaultCols }) => {
                  const isExpanded = expandedId === item.id;
                  const isShrunk = hasAnyExpanded && !isExpanded;

                  // Calcula a proporção horizontal na mesma linha sem mudar o lugar do card
                  let cardFlexGrow = defaultCols;
                  if (activeInRow && row.length > 1) {
                    const expandedCols = activeInRow.defaultCols >= 8 ? 9 : 8;
                    const remainingCols = 12 - expandedCols;
                    cardFlexGrow = isExpanded
                      ? expandedCols
                      : remainingCols / (row.length - 1);
                  }

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 28,
                      }}
                      style={{ flexGrow: cardFlexGrow, flexBasis: 0 }}
                      className="min-w-0 h-full"
                    >
                      <StaggerItem className="w-full h-full">
                        <PortfolioCard
                          item={item}
                          isExpanded={isExpanded}
                          isShrunk={isShrunk}
                          onToggle={() => handleSelectCard(item.id)}
                          className="w-full h-full"
                        />
                      </StaggerItem>
                    </motion.div>
                  );
                })}
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </LayoutGroup>
  );
}

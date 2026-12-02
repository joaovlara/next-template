import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { ServicesData } from "../../data/data";

interface CardServices1Props {
  onPrev?: () => void;
  onNext?: () => void;
}

const CardServices1: React.FC<CardServices1Props> = ({ onPrev, onNext }) => {
  const service = ServicesData[0];

  if (!service) return null;

  const {
    title,
    description,
    primaryStat,
    secondaryStat,
    highlightStat,
    activeVerticalBars,
    activeHorizontalBars,
  } = service;

  const totalVerticalBars = 24;
  const totalHorizontalBars = 9;

  return (
    <section className="card relative overflow-hidden bg-brand-dark text-brand-light w-[90vw] md:w-[70vw] md:min-h-125 shrink-0 p-6 sm:p-8 md:p-12 flex flex-col justify-between select-none">
      {/* Cabeçalho: Título + Descrição */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-bakbak text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[0.95] tracking-tight text-brand-light whitespace-pre-line">
            {title}
          </h2>
        </div>

        <div className="lg:col-span-7 lg:pl-4">
          <p className="text-sm sm:text-base leading-relaxed text-brand-gray">
            {description.before}
            {description.highlight && (
              <span className="font-medium text-brand-yellow">
                {description.highlight}
              </span>
            )}
            {description.after}
          </p>
        </div>
      </div>

      {/* Área inferior: Cards sobrepostos + Navegação */}
      <div className="mt-10 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        {/* Grupo de cards estatísticos */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end translate-y-2 sm:translate-y-10 md:translate-y-12">
          {/* Card 1: Claro */}
          <div className="relative z-20 w-full sm:w-64 md:w-72 -rotate-2 sm:-rotate-3">
            <div className="absolute -top-2.5 -left-2 h-full w-full rounded-2xl bg-brand-black" />

            <div className="relative rounded-2xl bg-brand-light p-5 pb-8 sm:pb-12 text-brand-black shadow-lg">
              {/* Barras verticais */}
              <div className="mb-5 flex items-center justify-between gap-1">
                {Array.from({ length: totalVerticalBars }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-3.5 w-0.5 rounded-full ${
                      index >= totalVerticalBars - activeVerticalBars
                        ? "bg-brand-red"
                        : "bg-brand-black/15"
                    }`}
                  />
                ))}
              </div>

              {/* Métrica primária */}
              <div className="flex items-center gap-3">
                <div className="font-bakbak text-5xl sm:text-6xl leading-none tracking-tight">
                  {primaryStat.value}
                  {primaryStat.suffix && (
                    <span className="text-2xl sm:text-3xl">
                      {primaryStat.suffix}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium leading-tight text-brand-black/80 whitespace-pre-line">
                  {primaryStat.label}
                </span>
              </div>

              {/* Métrica secundária */}
              <div className="mt-3 flex items-center gap-3">
                <div className="font-bakbak text-5xl sm:text-6xl leading-none tracking-tight">
                  {secondaryStat.value}
                  {secondaryStat.suffix && (
                    <span className="text-2xl sm:text-3xl">
                      {secondaryStat.suffix}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium leading-tight text-brand-black/80 whitespace-pre-line">
                  {secondaryStat.label}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Destaque amarelo */}
          <div className="relative z-10 w-full sm:w-56 md:w-64 -mt-4 sm:mt-0 sm:-ml-4 sm:translate-y-4 -rotate-2 sm:-rotate-3">
            <div className="absolute -top-2.5 right-2 h-full w-full rounded-2xl bg-brand-black" />

            <div className="relative rounded-2xl bg-brand-yellow p-5 pb-8 sm:pb-12 text-brand-black shadow-lg">
              {/* Barra segmentada horizontal */}
              <div className="mb-4 flex items-center gap-1.5">
                {Array.from({ length: totalHorizontalBars }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 flex-1 rounded-full ${
                      index < totalHorizontalBars - activeHorizontalBars
                        ? "bg-brand-black/20"
                        : "bg-brand-black"
                    }`}
                  />
                ))}
              </div>

              {/* Métrica em destaque */}
              <div className="flex items-end gap-2">
                <div className="flex flex-col">
                  {highlightStat.prefix && (
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {highlightStat.prefix}
                    </span>
                  )}
                  <span className="font-bakbak text-6xl sm:text-7xl leading-none">
                    {highlightStat.value}
                  </span>
                </div>
                {highlightStat.suffix && (
                  <span className="font-bakbak text-3xl leading-none mb-1">
                    {highlightStat.suffix}
                  </span>
                )}
                <span className="mb-1 ml-1 text-xs font-medium leading-tight text-brand-black/80 whitespace-pre-line">
                  {highlightStat.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Botões de navegação do carrossel */}
        <div className="relative z-30 flex items-center gap-3 self-end md:self-auto pb-1">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-light/40 text-brand-light hover:bg-brand-light hover:text-brand-black"
          >
            <FiArrowLeft className="text-lg" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Próximo"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red text-brand-light hover:bg-brand-orange"
          >
            <FiArrowRight className="text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CardServices1;

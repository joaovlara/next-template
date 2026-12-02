import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { ServicesData2 } from "../../data/data";

interface CardServices2Props {
  onPrev?: () => void;
  onNext?: () => void;
}

const CardServices2: React.FC<CardServices2Props> = ({ onPrev, onNext }) => {
  const { eyebrow, title, description, topCard, bottomCard } = ServicesData2;
  const totalDots = 12;

  return (
    <section className="card relative overflow-hidden bg-brand-red text-brand-light w-[90vw] md:w-[70vw] md:min-h-125 shrink-0 p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row justify-between gap-10 select-none">
      {/* Coluna Esquerda: Conteúdo editorial + Navegação */}
      <div className="lg:w-1/2 flex flex-col justify-between gap-8">
        <div>
          <span className="inline-block mb-3 rounded-full bg-brand-black px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-light">
            {eyebrow}
          </span>

          <h2 className="font-bakbak text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[0.95] tracking-tight text-brand-light whitespace-pre-line">
            {title}
          </h2>

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-brand-light/90">
            {description.before}
            {description.highlight && (
              <span className="font-semibold text-brand-black">
                {description.highlight}
              </span>
            )}
            {description.after}
          </p>
        </div>

        {/* Botões de navegação */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-light/60 text-brand-light hover:bg-brand-light hover:text-brand-black"
          >
            <FiArrowLeft className="text-lg" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Próximo"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-black text-brand-light hover:bg-brand-light hover:text-brand-black"
          >
            <FiArrowRight className="text-lg" />
          </button>
        </div>
      </div>

      {/* Coluna Direita: Cards empilhados em diagonal */}
      <div className="lg:w-1/2 relative flex flex-col sm:flex-row lg:flex-col justify-end items-center lg:items-end translate-y-2 sm:translate-y-8 lg:translate-y-12">
        {/* Card Superior: Fundo escuro com mini gráfico de barras */}
        <div className="relative z-10 w-full sm:w-64 lg:w-72 rotate-2 lg:mr-6">
          <div className="absolute -top-2.5 -right-2 h-full w-full rounded-2xl bg-brand-black" />

          <div className="relative rounded-2xl bg-brand-dark p-5 text-brand-light shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">
                {topCard.badge}
              </span>

              {/* Mini gráfico de barras */}
              <div className="flex items-end gap-1 h-5">
                {topCard.bars.map((height, index) => (
                  <span
                    key={index}
                    style={{ height: `${height}%` }}
                    className={`w-1 rounded-full ${
                      index === topCard.bars.length - 1
                        ? "bg-brand-yellow"
                        : "bg-brand-light/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="font-bakbak text-5xl sm:text-6xl leading-none tracking-tight text-brand-light">
                {topCard.value}
                {topCard.suffix && (
                  <span className="text-2xl sm:text-3xl text-brand-yellow">
                    {topCard.suffix}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium leading-tight text-brand-gray whitespace-pre-line">
                {topCard.label}
              </span>
            </div>
          </div>
        </div>

        {/* Card Inferior: Claro com matriz de pontos e tags */}
        <div className="relative z-20 w-full sm:w-72 lg:w-80 -mt-3 sm:mt-0 sm:-ml-4 lg:ml-0 lg:-mt-4 -rotate-2">
          <div className="absolute -top-2.5 -left-2 h-full w-full rounded-2xl bg-brand-black" />

          <div className="relative rounded-2xl bg-brand-light p-5 pb-8 sm:pb-10 text-brand-black shadow-lg">
            {/* Matriz horizontal de pontos */}
            <div className="mb-4 flex items-center justify-between gap-1.5">
              {Array.from({ length: totalDots }).map((_, index) => (
                <span
                  key={index}
                  className={`h-2 w-2 rounded-full ${
                    index < bottomCard.activeDots
                      ? "bg-brand-red"
                      : "bg-brand-black/15"
                  }`}
                />
              ))}
            </div>

            {/* Métrica principal */}
            <div className="flex items-center gap-3">
              <div className="font-bakbak text-5xl sm:text-6xl leading-none tracking-tight">
                {bottomCard.value}
                {bottomCard.suffix && (
                  <span className="text-2xl sm:text-3xl">
                    {bottomCard.suffix}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium leading-tight text-brand-black/80 whitespace-pre-line">
                {bottomCard.label}
              </span>
            </div>

            {/* Pílulas de pilares */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {bottomCard.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-black/10 px-2.5 py-1 text-[11px] font-medium text-brand-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardServices2;

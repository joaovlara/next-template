import React from "react";
import { ServicesData2 } from "../../data/data";
import CardControls from "./CardControls";
import {
  FloatingStatCard,
  StatMetric,
  MiniBarChart,
  DotMatrix,
} from "./FloatingStatCard";

interface CardServices2Props {
  onPrev?: () => void;
  onNext?: () => void;
}

const CardServices2: React.FC<CardServices2Props> = ({ onPrev, onNext }) => {
  const { eyebrow, title, description, topCard, bottomCard } = ServicesData2;

  return (
    <section className="card relative overflow-hidden bg-brand-red text-brand-light w-[90vw] md:w-[70vw] md:min-h-125 shrink-0 p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row justify-between gap-10 select-none">
      {/* Coluna Esquerda */}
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

        <CardControls variant="red" onPrev={onPrev} onNext={onNext} />
      </div>

      {/* Coluna Direita */}
      <div className="lg:w-1/2 relative flex flex-col sm:flex-row lg:flex-col justify-end items-center lg:items-end translate-y-2 sm:translate-y-8 lg:translate-y-12">
        <FloatingStatCard
          variant="dark"
          tilt="right"
          shadowOffset="top-right"
          className="z-10 w-full sm:w-64 lg:w-72 lg:mr-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gray">
              {topCard.badge}
            </span>
            <MiniBarChart bars={topCard.bars} />
          </div>

          <StatMetric
            value={topCard.value}
            suffix={topCard.suffix}
            label={topCard.label}
            suffixClassName="text-brand-yellow"
            labelClassName="text-brand-gray opacity-100"
          />
        </FloatingStatCard>

        <FloatingStatCard
          variant="light"
          tilt="left"
          shadowOffset="top-left"
          className="z-20 w-full sm:w-72 lg:w-80 -mt-3 sm:mt-0 sm:-ml-4 lg:ml-0 lg:-mt-4"
          innerClassName="pb-8 sm:pb-10"
        >
          <DotMatrix activeCount={bottomCard.activeDots} />

          <StatMetric
            value={bottomCard.value}
            suffix={bottomCard.suffix}
            label={bottomCard.label}
          />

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
        </FloatingStatCard>
      </div>
    </section>
  );
};

export default CardServices2;

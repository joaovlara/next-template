import React from "react";
import { ServicesData } from "../../data/data";
import CardControls from "./CardControls";
import {
  FloatingStatCard,
  StatMetric,
  VerticalTicks,
  SegmentedBar,
} from "./FloatingStatCard";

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

  return (
    <section className="card relative overflow-hidden bg-brand-dark text-brand-light w-[90vw] md:w-[70vw] md:min-h-125 shrink-0 p-6 sm:p-8 md:p-12 flex flex-col justify-between select-none">
      {/* Cabeçalho */}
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

      {/* Área inferior */}
      <div className="mt-10 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-end translate-y-2 sm:translate-y-10 md:translate-y-12">
          <FloatingStatCard
            variant="light"
            tilt="left"
            shadowOffset="top-left"
            className="z-20 w-full sm:w-64 md:w-72"
            innerClassName="pb-8 sm:pb-12"
          >
            <VerticalTicks activeCount={activeVerticalBars} />

            <StatMetric
              value={primaryStat.value}
              suffix={primaryStat.suffix}
              label={primaryStat.label}
            />

            <StatMetric
              value={secondaryStat.value}
              suffix={secondaryStat.suffix}
              label={secondaryStat.label}
              className="mt-3"
            />
          </FloatingStatCard>

          <FloatingStatCard
            variant="yellow"
            tilt="left"
            shadowOffset="top-right"
            className="z-10 w-full sm:w-56 md:w-64 -mt-4 sm:mt-0 sm:-ml-4 sm:translate-y-4"
            innerClassName="pb-8 sm:pb-12"
          >
            <SegmentedBar activeCount={activeHorizontalBars} />

            <StatMetric
              size="lg"
              prefix={highlightStat.prefix}
              value={highlightStat.value}
              suffix={highlightStat.suffix}
              label={highlightStat.label}
            />
          </FloatingStatCard>
        </div>

        <CardControls
          variant="dark"
          onPrev={onPrev}
          onNext={onNext}
          className="self-end md:self-auto pb-1"
        />
      </div>
    </section>
  );
};

export default CardServices1;

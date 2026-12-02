import React from "react";

export type StatCardVariant = "light" | "yellow" | "dark" | "teal" | "red";
export type StatCardTilt = "left" | "right" | "none";
export type StatCardShadowOffset = "top-left" | "top-right";

interface FloatingStatCardProps {
  variant?: StatCardVariant;
  tilt?: StatCardTilt;
  shadowOffset?: StatCardShadowOffset;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<StatCardVariant, string> = {
  light: "bg-brand-light text-brand-black",
  yellow: "bg-brand-yellow text-brand-black",
  dark: "bg-brand-dark text-brand-light",
  teal: "bg-brand-teal text-brand-black",
  red: "bg-brand-red text-brand-light",
};

const TILT_STYLES: Record<StatCardTilt, string> = {
  left: "-rotate-2 sm:-rotate-3",
  right: "rotate-2",
  none: "",
};

const SHADOW_STYLES: Record<StatCardShadowOffset, string> = {
  "top-left": "-top-2.5 -left-2",
  "top-right": "-top-2.5 -right-2",
};

export const FloatingStatCard: React.FC<FloatingStatCardProps> = ({
  variant = "light",
  tilt = "left",
  shadowOffset = "top-left",
  className = "",
  innerClassName = "",
  children,
}) => {
  return (
    <div className={`relative ${TILT_STYLES[tilt]} ${className}`}>
      {/* Camada de sombra sólida deslocada */}
      <div
        className={`absolute ${SHADOW_STYLES[shadowOffset]} h-full w-full rounded-2xl bg-brand-black`}
      />

      {/* Superfície do card */}
      <div
        className={`relative rounded-2xl p-5 shadow-lg ${VARIANT_STYLES[variant]} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
};

/* Bloco padronizado de número + sufixo + legenda */
interface StatMetricProps {
  prefix?: string;
  value: string;
  suffix?: string;
  label: string;
  size?: "md" | "lg";
  suffixClassName?: string;
  labelClassName?: string;
  className?: string;
}

export const StatMetric: React.FC<StatMetricProps> = ({
  prefix,
  value,
  suffix,
  label,
  size = "md",
  suffixClassName = "",
  labelClassName = "opacity-80",
  className = "",
}) => {
  const valueSize =
    size === "lg" ? "text-6xl sm:text-7xl" : "text-5xl sm:text-6xl";

  return (
    <div
      className={`flex ${prefix ? "items-end gap-2" : "items-center gap-3"} ${className}`}
    >
      <div className="flex flex-col">
        {prefix && (
          <span className="text-xs font-bold uppercase tracking-wider">
            {prefix}
          </span>
        )}
        <div className={`font-bakbak ${valueSize} leading-none tracking-tight`}>
          {value}
          {!prefix && suffix && (
            <span className={`text-2xl sm:text-3xl ${suffixClassName}`}>
              {suffix}
            </span>
          )}
        </div>
      </div>

      {prefix && suffix && (
        <span
          className={`font-bakbak text-3xl leading-none mb-1 ${suffixClassName}`}
        >
          {suffix}
        </span>
      )}

      <span
        className={`text-xs font-medium leading-tight whitespace-pre-line ${prefix ? "mb-1 ml-1" : ""} ${labelClassName}`}
      >
        {label}
      </span>
    </div>
  );
};

/* Indicador 1: Barras verticais */
export const VerticalTicks: React.FC<{
  total?: number;
  activeCount: number;
  activeColor?: string;
  inactiveColor?: string;
}> = ({
  total = 24,
  activeCount,
  activeColor = "bg-brand-red",
  inactiveColor = "bg-brand-black/15",
}) => (
  <div className="mb-5 flex items-center justify-between gap-1">
    {Array.from({ length: total }).map((_, index) => (
      <span
        key={index}
        className={`h-3.5 w-0.5 rounded-full ${
          index >= total - activeCount ? activeColor : inactiveColor
        }`}
      />
    ))}
  </div>
);

/* Indicador 2: Barra horizontal segmentada */
export const SegmentedBar: React.FC<{
  total?: number;
  activeCount: number;
  activeColor?: string;
  inactiveColor?: string;
}> = ({
  total = 9,
  activeCount,
  activeColor = "bg-brand-black",
  inactiveColor = "bg-brand-black/20",
}) => (
  <div className="mb-4 flex items-center gap-1.5">
    {Array.from({ length: total }).map((_, index) => (
      <span
        key={index}
        className={`h-1.5 flex-1 rounded-full ${
          index < total - activeCount ? inactiveColor : activeColor
        }`}
      />
    ))}
  </div>
);

/* Indicador 3: Mini gráfico de barras */
export const MiniBarChart: React.FC<{
  bars: number[];
  peakColor?: string;
  barColor?: string;
}> = ({
  bars,
  peakColor = "bg-brand-yellow",
  barColor = "bg-brand-light/30",
}) => (
  <div className="flex items-end gap-1 h-5">
    {bars.map((height, index) => (
      <span
        key={index}
        style={{ height: `${height}%` }}
        className={`w-1 rounded-full ${
          index === bars.length - 1 ? peakColor : barColor
        }`}
      />
    ))}
  </div>
);

/* Indicador 4: Matriz de pontos */
export const DotMatrix: React.FC<{
  total?: number;
  activeCount: number;
  activeColor?: string;
  inactiveColor?: string;
}> = ({
  total = 12,
  activeCount,
  activeColor = "bg-brand-red",
  inactiveColor = "bg-brand-black/15",
}) => (
  <div className="mb-4 flex items-center justify-between gap-1.5">
    {Array.from({ length: total }).map((_, index) => (
      <span
        key={index}
        className={`h-2 w-2 rounded-full ${
          index < activeCount ? activeColor : inactiveColor
        }`}
      />
    ))}
  </div>
);

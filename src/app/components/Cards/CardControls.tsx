import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export type ControlsVariant = "dark" | "red";

interface CardControlsProps {
  onPrev?: () => void;
  onNext?: () => void;
  variant?: ControlsVariant;
  className?: string;
}

const CONTROLS_STYLES: Record<ControlsVariant, { prev: string; next: string }> =
  {
    dark: {
      prev: "border-brand-light/40 text-brand-light hover:bg-brand-light hover:text-brand-black",
      next: "bg-brand-red text-brand-light hover:bg-brand-orange",
    },
    red: {
      prev: "border-brand-light/60 text-brand-light hover:bg-brand-light hover:text-brand-black",
      next: "bg-brand-black text-brand-light hover:bg-brand-light hover:text-brand-black",
    },
  };

const CardControls: React.FC<CardControlsProps> = ({
  onPrev,
  onNext,
  variant = "dark",
  className = "",
}) => {
  const styles = CONTROLS_STYLES[variant];

  return (
    <div className={`relative z-30 flex items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Anterior"
        className={`flex h-11 w-11 items-center justify-center rounded-full border ${styles.prev}`}
      >
        <FiArrowLeft className="text-lg" />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Próximo"
        className={`flex h-11 w-11 items-center justify-center rounded-full ${styles.next}`}
      >
        <FiArrowRight className="text-lg" />
      </button>
    </div>
  );
};

export default CardControls;

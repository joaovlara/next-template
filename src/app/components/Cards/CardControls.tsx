import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export type ControlsVariant = "dark" | "red";

interface CardControlsProps {
  onPrev?: () => void;
  onNext?: () => void;
  variant?: ControlsVariant;
  className?: string;
}

const CardControls: React.FC<CardControlsProps> = ({
  onPrev,
  onNext,
  variant = "dark",
  className = "",
}) => {
  return (
    <div className={`relative z-30 flex items-center gap-3 ${className}`.trim()}>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Anterior"
        className={`ctrl-btn ctrl-btn-${variant}-prev`}
      >
        <FiArrowLeft className="text-lg" />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Próximo"
        className={`ctrl-btn ctrl-btn-${variant}-next`}
      >
        <FiArrowRight className="text-lg" />
      </button>
    </div>
  );
};

export default CardControls;
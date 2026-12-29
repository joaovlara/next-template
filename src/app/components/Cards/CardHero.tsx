import { FiArrowUpRight } from "react-icons/fi";
import { infos } from "@data/data";
import { FadeUp } from "../Animations/FadeUp";

interface CardHeroProps {
  text: string;
}

export function CardHero({ text }: CardHeroProps) {
  return (
    <FadeUp className="card-hero">
      <p className="text-2xl md:text-3xl font-medium text-brand-black leading-tight">
        {text}
      </p>

      <a
        href={infos.wppLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar em contato pelo WhatsApp"
        className="btn-circle"
      >
        <FiArrowUpRight />
      </a>
    </FadeUp>
  );
}
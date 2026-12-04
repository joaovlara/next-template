import { FiArrowUpRight } from "react-icons/fi";
import { infos } from "@data/data";

interface CardHeroProps {
  text: string;
}

export function CardHero({ text }: CardHeroProps) {
  return (
    <div className="bg-brand-orange h-30 card flex justify-around items-center">
      <p className="text-2xl max-w-2/3 text-black md:text-3xl">{text}</p>
      <a
        href={infos.wppLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar em contato pelo WhatsApp"
        className="bg-brand-yellow hover:bg-brand-teal hover:scale-110 hover:rotate-45 active:scale-95 rounded-full text-4xl p-3 transition-all duration-300 ease-out"
      >
        <FiArrowUpRight />
      </a>
    </div>
  );
}
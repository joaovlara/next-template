import { PortfolioItem } from "../../types/types";

interface PortfolioCardProps {
  item: PortfolioItem;
  className?: string;
}

export function PortfolioCard({ item, className = "" }: PortfolioCardProps) {
  return (
    <div
      className={`bento-card group relative overflow-hidden rounded-2xl cursor-pointer ${className}`}
    >
      {/* Imagem de fundo que expande no hover */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      {/* Conteúdo na frente da imagem */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
        <span className="text-xs uppercase tracking-wider text-white/70">
          {item.label}
        </span>
        <h3 className="text-2xl font-bold">{item.title}</h3>
      </div>
    </div>
  );
}

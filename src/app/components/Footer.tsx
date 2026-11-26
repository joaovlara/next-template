import React from "react";
import { navigation, social, infos } from "@data/data";
import Badge from "./Badge";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="py-20">
      <section className="container mx-auto px-4">
        {/* Linha Superior: Centralizado no mobile | Lado a lado no desktop */}
        <article className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:text-left gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 max-w-md">
            <Image
              src="/favicon.ico"
              alt="Logo"
              height={80}
              width={80}
              className="object-contain shrink-0"
            />
            <p className="text-base opacity-80 leading-relaxed">
              Desenvolvedor web com foco em interfaces modernas, performance e
              experiência do usuário.
            </p>
          </div>

          {/* Menu aumentado */}
          <nav className="flex flex-wrap items-center justify-center md:justify-end gap-7 text-base font-medium">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href || "#"}
                className="transition-opacity hover:opacity-75"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </article>

        {/* Separador horizontal */}
        <hr className="my-10 border-t border-brand-gray/30" />

        {/* Linha Inferior: Centralizado no mobile | Extremidades no desktop */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <span className="text-xs opacity-70">
            {infos.copyright ||
              `© ${new Date().getFullYear()} ${infos.nome || "Todos os direitos reservados."}`}
          </span>

          {/* Redes Sociais com ícones maiores */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
            {social.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  <Badge
                    variant="yellow"
                    className="px-4 py-2.5 text-base capitalize transition-transform hover:scale-105"
                  >
                    <Icon className="text-2xl" />
                    <span>{item.name}</span>
                  </Badge>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
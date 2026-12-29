import React from "react";
import { navigation, social, infos } from "@data/data";
import Badge from "./Badge";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="py-20">
      <section className="container">
        {/* Linha Superior */}
        <article className="footer-top">
          <div className="flex flex-col md:flex-row items-center gap-4 max-w-md">
            <Image
              src="/favicon.ico"
              alt="Logo"
              height={80}
              width={80}
              className="object-contain shrink-0"
            />
            <p className="text-body opacity-80">
              Desenvolvedor web com foco em interfaces modernas, performance e
              experiência do usuário.
            </p>
          </div>

          {/* Menu */}
          <nav className="flex flex-wrap items-center justify-center md:justify-end gap-7">
            {navigation.map((item, index) => (
              <a key={index} href={item.href || "#"} className="item-nav">
                {item.name}
              </a>
            ))}
          </nav>
        </article>

        <hr className="divider" />

        {/* Linha Inferior */}
        <div className="footer-bottom">
          <span className="caption not-italic opacity-70">
            {infos.copyright ||
              `© ${new Date().getFullYear()} ${infos.nome || "Todos os direitos reservados."}`}
          </span>

          {/* Redes Sociais */}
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
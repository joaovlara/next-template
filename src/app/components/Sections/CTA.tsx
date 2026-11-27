import { CTA as ctaData, infos, social } from "@data/data";
import { FaArrowRight } from "react-icons/fa";
import Card from "../Cards/Card";
import Badge from "../Badge";
import { FadeUp } from "../Animations/FadeUp";
import { FadeX } from "../Animations/FadeX";
import TextType from "../Animations/TexType";
import SplitText from "../Animations/SplitText";
import { StaggerContainer } from "../Animations/Stagger";

export default function CTA() {
  const email = infos.email || "contato@seudominio.com";
  const phone = infos.telefone || "(00) 00000-0000";
  const phoneHref = infos.telefone
    ? `tel:${infos.telefone.replace(/\D/g, "")}`
    : "#";
  const contactHref =
    infos.wppLink || (infos.email ? `mailto:${infos.email}` : "#");

  return (
    <section id="contact" className="container py-8 md:py-10">
      <FadeUp>
        <Card
          variant="yellow"
          className="text-brand-dark rounded-3xl p-6 md:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-8 md:gap-10">
            <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
              {/* Largura controlada para quebrar o título naturalmente */}
              <div className="space-y-6 max-w-3xl">
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-brand-dark/50" />
                  <TextType
                    text={ctaData.eyebrow}
                    className="text-xs md:text-sm tracking-[0.28em] uppercase font-medium"
                  />
                </div>

                <h3 className="font-bakbak uppercase leading-[0.9] text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                  {ctaData.title}
                  <span className="text-brand-light">
                    {ctaData.titleHighlight}
                  </span>
                </h3>

                <p className="text-lg md:text-2xl leading-relaxed">
                  {ctaData.description}
                </p>
              </div>
              <FadeUp>
                <a
                  className="justify-self-start lg:justify-self-end inline-flex items-center gap-4 rounded-full bg-brand-dark text-brand-light px-8 py-4 md:px-10 md:py-5 text-base md:text-lg font-semibold uppercase tracking-wider hover:bg-brand-black transition-colors"
                  href={contactHref}
                  target={infos.wppLink ? "_blank" : undefined}
                  rel={infos.wppLink ? "noopener noreferrer" : undefined}
                >
                  {ctaData.buttonText}
                  <FaArrowRight className="text-base" aria-hidden="true" />
                </a>
              </FadeUp>
            </div>

            <hr className="border-brand-dark/20" />

            <div className="grid gap-8 md:grid-cols-3 text-base">
              <div className="space-y-2.5">
                <p className="text-xs tracking-[0.24em] uppercase font-medium text-brand-dark/80">
                  {ctaData.contactLabel}
                </p>
                <div className="space-y-1 font-semibold text-base md:text-lg">
                  <a
                    className="block hover:opacity-75 transition-opacity"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                  <a
                    className="block hover:opacity-75 transition-opacity"
                    href={phoneHref}
                  >
                    {phone}
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs tracking-[0.24em] uppercase font-medium text-brand-dark/80">
                  {ctaData.socialLabel}
                </p>
                <div className="flex flex-wrap gap-2">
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
                          variant="black"
                          className=" transition-transform hover:scale-105"
                        >
                          <Icon className="text-sm text-brand-yellow" />
                          <span className="text-brand-yellow">{item.name}</span>
                        </Badge>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="text-base md:text-lg leading-relaxed md:max-w-sm">
                <TextType text={ctaData.supportText} />
              </div>
            </div>
          </div>
        </Card>
      </FadeUp>
    </section>
  );
}

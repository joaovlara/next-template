import { CTA as ctaData, infos, social } from "@data/data";
import { FaArrowRight } from "react-icons/fa";
import Card from "../Cards/Card";
import Badge from "../Badge";
import { FadeUp } from "../Animations/FadeUp";
import TextType from "../Animations/TexType";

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
        <Card variant="yellow" className="cta-card">
          <div className="flex flex-col gap-8 md:gap-10">
            <div className="cta-header">
              {/* Largura controlada para quebrar o título naturalmente */}
              <div className="space-y-6 max-w-3xl">
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-brand-dark/50" />
                  <TextType text={ctaData.eyebrow} className="cta-eyebrow" />
                </div>

                <h3 className="cta-title">
                  {ctaData.title}
                  <span className="text-brand-light">
                    {ctaData.titleHighlight}
                  </span>
                </h3>

                <p className="text-lg md:text-2xl leading-relaxed">
                  {ctaData.description}
                </p>
              </div>

              <FadeUp className="justify-self-start lg:justify-self-end">
                <a
                  className="btn-cta"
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

            <div className="cta-footer-grid">
              <div className="space-y-2.5">
                <p className="cta-label">{ctaData.contactLabel}</p>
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
                <p className="cta-label">{ctaData.socialLabel}</p>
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
                          className="text-brand-yellow transition-transform hover:scale-105"
                        >
                          <Icon className="text-sm" />
                          <span>{item.name}</span>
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

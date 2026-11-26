import { infos, social } from "@data/data";
import Card from "../Cards/Card";
import Badge from "../Badge"; // ajuste o caminho do import se necessário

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
      <Card
        variant="yellow"
        className="text-brand-dark rounded-3xl p-6 md:p-10 lg:p-12"
      >
        <div className="flex flex-col gap-8 md:gap-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-brand-dark/50" />
                <p className="text-xs md:text-sm tracking-[0.28em] uppercase font-medium">
                  Vamos criar juntos
                </p>
              </div>

              <h3 className="font-bakbak uppercase leading-[0.9] text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-5xl">
                Sua marca
                <br />
                merece um site
                <br />
                <span className="text-brand-light">a altura.</span>
              </h3>

              <p className="text-lg md:text-2xl max-w-3xl leading-relaxed">
                Vamos desenvolver uma presenca online clara, memoravel e
                preparada para gerar resultado.
              </p>
            </div>

            <a
              className="justify-self-start lg:justify-self-end inline-flex items-center gap-4 rounded-full bg-brand-dark text-brand-light px-8 py-4 md:px-10 md:py-5 text-base md:text-lg font-semibold uppercase tracking-wider hover:bg-brand-black transition-colors"
              href={contactHref}
              target={infos.wppLink ? "_blank" : undefined}
              rel={infos.wppLink ? "noopener noreferrer" : undefined}
            >
              Contato
              <span aria-hidden="true">&#8594;</span>
            </a>
          </div>

          <hr className="border-brand-dark/20" />

          {/* Seção inferior com textos reduzidos e badges pretos */}
          <div className="grid gap-8 md:grid-cols-3 text-base">
            {/* Contato direto */}
            <div className="space-y-2.5">
              <p className="text-xs tracking-[0.24em] uppercase font-medium text-brand-dark/80">
                Envie sua ideia, faca um orcamento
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

            {/* Redes sociais com Badges pretos menores */}
            <div className="space-y-2.5">
              <p className="text-xs tracking-[0.24em] uppercase font-medium text-brand-dark/80">
                Social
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
                        className="px-3 py-1.5 text-xs capitalize transition-transform hover:scale-105"
                      >
                        <Icon className="text-sm" />
                        <span>{item.name}</span>
                      </Badge>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Texto de apoio reduzido */}
            <div className="text-base md:text-lg leading-relaxed md:max-w-sm">
              <p>
                Design, desenvolvimento, tecnologia e estrategia em uma unica
                experiencia.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

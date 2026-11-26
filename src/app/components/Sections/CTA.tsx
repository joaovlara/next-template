import { infos } from "@data/data";
import Card from "../Cards/Card";

export default function CTA() {
  const email = infos.email || "joaodasilva@email.com";
  const phone = infos.telefone || "+55 11 99999-9999";
  const github = infos.github || "https://github.com";
  const whatsapp = infos.wppLink || "https://wa.me/5511999999999";
  const linkedin = infos.linkedin || "https://linkedin.com";
  const instagram = infos.instagram || "https://instagram.com";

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
              className="justify-self-start lg:justify-self-end inline-flex items-center gap-4 rounded-full bg-brand-dark text-brand-light px-8 py-4 md:px-10 md:py-5 text-base md:text-lg font-semibold uppercase tracking-wider hover:bg-brand-black"
              href="#"
            >
              Contato
              <span aria-hidden="true">&#8594;</span>
            </a>
          </div>

          <hr className="border-brand-dark/20" />

          <div className="grid gap-8 md:grid-cols-3 text-lg">
            <div className="space-y-3">
              <p className="text-xs md:text-sm tracking-[0.28em] uppercase font-medium text-brand-dark/80">
                Envie sua ideia, faca um orcamento
              </p>
              <div className="space-y-1 font-semibold text-xl md:text-2xl">
                <a className="block hover:opacity-75" href={`mailto:${email}`}>
                  {email}
                </a>
                <a className="block hover:opacity-75" href={`tel:${phone}`}>
                  {phone}
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs md:text-sm tracking-[0.28em] uppercase font-medium text-brand-dark/80">
                Social
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-xl md:text-2xl">
                <a href={github} target="_blank" rel="noreferrer">
                  Github
                </a>
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  Linkedin
                </a>
                <a href={instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </div>
            </div>

            <div className="text-xl md:text-2xl leading-relaxed md:max-w-sm">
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

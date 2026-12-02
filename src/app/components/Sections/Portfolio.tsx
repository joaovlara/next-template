import { PortfolioMobile } from "./portfolio/PortfolioMobile";
import { PortfolioDesktop } from "./portfolio/PortfolioDesktop";
import { PortfolioData, PortfolioHeaderData } from "../../data/data";
import { FadeUp } from "../Animations/FadeUp";

export default function Portfolio() {
  return (
    <section className="py-16 bg-brand-orange text-brand-black">
      <article className="container px-4">
        <FadeUp className="space-y-6 pb-8">
          <h2 className="font-bakbak text-4xl md:text-6xl font-bold uppercase">
            {PortfolioHeaderData.title}
          </h2>
          <p className="max-w-2xl leading-relaxed">
            {PortfolioHeaderData.description}
          </p>
        </FadeUp>

        <PortfolioMobile items={PortfolioData} />
        <PortfolioDesktop items={PortfolioData} />
      </article>
    </section>
  );
}

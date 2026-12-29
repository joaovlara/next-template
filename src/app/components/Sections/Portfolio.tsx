import { PortfolioMobile } from "./portfolio/PortfolioMobile";
import { PortfolioDesktop } from "./portfolio/PortfolioDesktop";
import { PortfolioData, PortfolioHeaderData } from "../../data/data";
import { FadeUp } from "../Animations/FadeUp";

export default function Portfolio() {
  return (
    <section className="section-orange">
      <article className="container">
        <FadeUp className="space-y-6 pb-8">
          <h2 className="section-title">{PortfolioHeaderData.title}</h2>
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
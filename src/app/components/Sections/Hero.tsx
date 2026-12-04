import TextType from "../Animations/TexType";
import { StaggerContainer, StaggerItem } from "../Animations/Stagger";
import { HeroSocials } from "./hero/HeroSocials";
import { CardHero } from "../Cards/CardHero";
import { HeroData } from "../../data/data";

export default function Hero() {
  return (
    <section className="hero-section">
      <article className="container">
        <div className="hero-layout">
          <HeroSocials delay={0.8} staggerDelay={0.35} />

          <StaggerContainer staggerDelay={0.3} className="space-y-9 flex-1">
            <StaggerItem>
              <h1>{HeroData.h1}</h1>
            </StaggerItem>

            <StaggerItem className="grid md:grid-cols-2 gap-8 items-start">
              <CardHero text={HeroData.cardText} />

              <TextType
                text={HeroData.description}
                className="hero-subtitle md:px-3 md:pt-4"
                cursorClassName="text-brand-teal"
              />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </article>
    </section>
  );
}
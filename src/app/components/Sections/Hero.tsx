import TextType from "../Animations/TexType";
import { StaggerContainer, StaggerItem } from "../Animations/Stagger";
import { HeroSocials } from "./hero/HeroSocials";
import { CardHero } from "../Cards/CardHero";
import { HeroData } from "../../data/data";

export default function Hero() {
  return (
    <section className="md:py-12 min-h-[85vh] flex items-center justify-center">
      <article className="container">
        <div className="flex flex-col md:flex-row md:items-center">
          <HeroSocials delay={0.8} staggerDelay={0.35} />

          <StaggerContainer staggerDelay={0.3} className="space-y-9">
            <StaggerItem>
              <h1>{HeroData.h1}</h1>
            </StaggerItem>

            <StaggerItem className="grid md:grid-cols-2 space-y-9">
              <CardHero text={HeroData.cardText} />

              <TextType
                text={HeroData.description}
                className="md:px-3 font-semibold pb-3 text-2xl md:text-3xl md:pt-9"
              />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </article>
    </section>
  );
}

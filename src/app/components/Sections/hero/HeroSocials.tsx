import { StaggerContainer, StaggerItem } from "@components/Animations/Stagger";
import { HeroData } from "@data/data";

interface HeroSocialsProps {
  delay?: number;
  staggerDelay?: number;
}

export function HeroSocials({
  delay = 0.8,
  staggerDelay = 0.35,
}: HeroSocialsProps) {
  return (
    <StaggerContainer
      startDelay={delay}
      staggerDelay={staggerDelay}
      className="hero-socials"
    >
      {HeroData.social.map((item) => {
        const Icon = item.icon;

        return (
          <StaggerItem key={item.name}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="social-icon-link"
            >
              <Icon className="size-6 md:size-7" />
            </a>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
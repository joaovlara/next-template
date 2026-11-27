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
      className="flex flex-row md:flex-col py-6 gap-3 md:gap-9 text-lg md:text-2xl pr-6 md:pr-15"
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
              className="inline-flex items-center justify-center transition-all duration-200 ease-out hover:scale-[1.15] hover:text-brand-yellow active:scale-95"
            >
              <Icon className="size-6" />
            </a>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
import { infos } from "@data/data";
import { FaGithub, FaGlobe } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import TextType from "../Animations/TexType";
import SplitText from "../Animations/SplitText";
import { FadeUp } from "../Animations/FadeUp";
import { StaggerContainer, StaggerItem } from "../Animations/Stagger";

export default function Hero() {
  return (
    <FadeUp className="md:py-12 min-h-[85vh] flex items-center justify-center">
      <article className="container">
        <div className="flex flex-col md:flex-row md:items-center">
          <StaggerContainer className="flex flex-row md:flex-col py-6 gap-3 md:gap-9 text-lg md:text-2xl pr-6 md:pr-15">
            <StaggerItem>
              <FaGithub />
            </StaggerItem>
            <StaggerItem>
              <FaGlobe />
            </StaggerItem>
          </StaggerContainer>
          <div className="space-y-9">
            <h1>
              Lorem ipsulume <br /> dotr sithe
              <span className="text-brand-yellow">dotmetsas</span> dotmetsas
            </h1>

            <FadeUp delay={0.5} className="grid md:grid-cols-2 space-y-9">
              <FadeUp
                delay={0.7}
                className="bg-brand-red h-30 card flex justify-around items-center"
              >
                <p className="text-2xl md:text-3xl">
                  Lorem ipsum dolor sit amet
                </p>
                <span className="bg-brand-yellow rounded-full text-4xl p-3">
                  <FiArrowUpRight />
                </span>
              </FadeUp>
              <TextType
                text="Lorem ipsulume dotr sithe dotmetsas ipsulume dotr sithe dotmetsas"
                className="md:px-3 text-2xl md:text-3xl md:pt-9"
              ></TextType>
            </FadeUp>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

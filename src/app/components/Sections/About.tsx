import { AboutData } from "@data/data";
import { FaGithub } from "react-icons/fa";
import { FadeUp } from "../Animations/FadeUp";

export default function About() {
  return (
    <section className="section-light">
      <FadeUp className="container">
        <h2 className="section-title">{AboutData.h2}</h2>

        <FadeUp delay={0.4} className="about-content">
          <div className="md:w-2/3">
            <h3 className="section-subtitle">{AboutData.h3}</h3>
            <p className="leading-relaxed text-base md:text-lg">
              {AboutData.p}
            </p>
          </div>

          <div className="flex justify-center items-center md:w-1/3">
            <FaGithub className="text-8xl md:text-9xl" />
          </div>
        </FadeUp>
      </FadeUp>
    </section>
  );
}

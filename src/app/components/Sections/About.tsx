import { AboutData } from "@data/data";
import { FaGithub } from "react-icons/fa";
import { FadeX } from "../Animations/FadeX";
import SplitText from "gsap/src/SplitText";
import { FadeUp } from "../Animations/FadeUp";

export default function About() {
  return (
    <section className=" py-9 bg-brand-light text-black">
      <FadeUp>
        <article className="container">
          <h2 className="text-4xl md:text-6xl">{AboutData.h2}</h2>
          <FadeUp className="container flex flex-row pt-9 space-y-3">
            <div className="md:w-2/3">
              <h3 className="text-2xl md:text-4xl">{AboutData.h3}</h3>
              <p>{AboutData.p}</p>
            </div>
            <div className="flex justify-center items-center md:w-1/3">
              <FaGithub className="text-9xl" />
            </div>
          </FadeUp>
        </article>
      </FadeUp>
    </section>
  );
}

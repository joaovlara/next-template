import LogoLoop from "@components/Animations/LogoLoop";
import {
  FaReact,
  FaNodeJs,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaAws,
  FaPenNib,
} from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";

const logosItems = [
  { node: <FaReact /> },
  { node: <FaNodeJs /> },
  { node: <FaJs /> },
  { node: <FaHtml5 /> },
  { node: <FaCss3Alt /> },
  { node: <FaGithub /> },
  { node: <FaAws /> },
  { node: <FaPenNib /> },
  { node: <SiTailwindcss /> },
  { node: <SiNextdotjs /> },
];

const Logos = () => {
  return (
    <section className="py-3 bg-brand-yellow text-black">
      <LogoLoop logos={logosItems} />
    </section>
  );
};

export default Logos;

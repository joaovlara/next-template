import {
  FaReact,
  FaNodeJs,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaAws,
  FaPenNib,
} from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";

export const infos = {
  nome: "",
  copyright: "",
  telefone: "",
  email: "",
  wppLink: "",
  instagram: "",
  facebook: "",
  github: "",
  linkedin: "",
  cv: "",
};

//Social

export const social = [
  { name: "instagram", icon: FaInstagram, url: infos.instagram, variant: "orange" as const },
  { name: "linkedin", icon: FaLinkedin, url: infos.linkedin, variant: "teal" as const },
  { name: "github", icon: FaGithub, url: infos.github, variant: "black" as const },
  { name: "whatsapp", icon: FaWhatsapp, url: infos.wppLink, variant: "dark" as const },
];

// Rotas

export const navigation = [
  { name: "Início", href: "#hero" },
  { name: "Serviços", href: "#services" },
  { name: "Sobre", href: "#about" },
  { name: "Portfólio", href: "#portfolio" },
  { name: "Contato", href: "#contact" },
];

/* ----------- Home ----------- */

export const Hero = {
  h1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
};

export const About = {};

export const Highlights = {};

export const Services = {};

export const Portfolio = {};

export const CTA = {
  eyebrow: "Vamos criar juntos",
  title: "Sua marca merece um site",
  titleHighlight: "à altura.",
  description:
    "Vamos desenvolver uma presença online clara, memorável e preparada para gerar resultado.",
  buttonText: "Contato",
  contactLabel: "Envie sua ideia, faça um orçamento",
  socialLabel: "Social",
  supportText:
    "Design, desenvolvimento, tecnologia e estratégia em uma única experiência.",
};

export const Footer = {};

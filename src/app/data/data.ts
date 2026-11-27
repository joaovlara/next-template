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
import { SiTailwindcss, SiNextdotjs, SiH3 } from "react-icons/si";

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
  {
    name: "instagram",
    icon: FaInstagram,
    url: infos.instagram,
    variant: "orange" as const,
  },
  {
    name: "linkedin",
    icon: FaLinkedin,
    url: infos.linkedin,
    variant: "teal" as const,
  },
  {
    name: "github",
    icon: FaGithub,
    url: infos.github,
    variant: "black" as const,
  },
  {
    name: "whatsapp",
    icon: FaWhatsapp,
    url: infos.wppLink,
    variant: "dark" as const,
  },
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

export const HeroData = {
  h1: "Lorem ipsulume dotr sithe dotmetsas dotmetsas",
  cardText: "Lorem ipsum dolor sit amet",
  description:
    "Lorem ipsulume dotr sithe dotmetsas ipsulume dotr sithe dotmetsas",
  social: [
    {
      name: "GitHub",
      url: infos.github,
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      url: infos.linkedin,
      icon: FaLinkedin,
    },
  ],
};

export const HighlightsData = {
  h2: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis remim.",
  cards: [
    {
      id: 1,
      variant: "yellow" as const,
      title: "Lorem Ipsum",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.",
    },
    {
      id: 2,
      variant: "teal" as const,
      title: "Dolor Sit",
      text: "Incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.",
    },
    {
      id: 3,
      variant: "orange" as const,
      title: "Amet Consectetur",
      text: "Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure.",
    },
  ],
};

export const AboutData = {
  h2: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis remim.",
  h3: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporisrem im",
  p: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporisrem im"
};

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

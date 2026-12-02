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

import { PortfolioItem } from "../types/types";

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
  p: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporisrem im",
};

export interface DescriptionContent {
  before: string;
  highlight?: string;
  after?: string;
}

export interface StatItem {
  value: string;
  suffix?: string;
  label: string;
}

export interface HighlightStatItem extends StatItem {
  prefix?: string;
}

export interface ServiceCardItem {
  id: number;
  title: string;
  description: DescriptionContent;
  primaryStat: StatItem;
  secondaryStat: StatItem;
  highlightStat: HighlightStatItem;
  activeVerticalBars: number;
  activeHorizontalBars: number;
}

export interface ServiceCard2Item {
  id: number;
  eyebrow: string;
  title: string;
  description: DescriptionContent;
  topCard: {
    badge: string;
    value: string;
    suffix?: string;
    label: string;
    bars: number[];
  };
  bottomCard: {
    value: string;
    suffix?: string;
    label: string;
    activeDots: number;
    tags: string[];
  };
}

export const ServicesData: ServiceCardItem[] = [
  {
    id: 1,
    title: "INVESTMENT\nRETURNS",
    description: {
      before:
        "Despite the challenges of an increasingly complex global economy, private equity continues to deliver strong returns. ",
      highlight:
        "Over the past five years, the average annual return on private equity investments has outperformed traditional asset classes.",
      after:
        " Looking forward, the focus on value creation through operational improvements, coupled with strategic exits, is likely to sustain attractive returns for investors.",
    },
    primaryStat: {
      value: "60",
      suffix: "%",
      label: "of\nInvestor",
    },
    secondaryStat: {
      value: "15",
      suffix: ".8%",
      label: "Average\nAnnual Returns",
    },
    highlightStat: {
      prefix: "USD",
      value: "4",
      suffix: "b",
      label: "Amount\nInvested",
    },
    activeVerticalBars: 5,
    activeHorizontalBars: 7,
  },
];

export const ServicesData2: ServiceCard2Item = {
  id: 2,
  eyebrow: "VALUE CREATION",
  title: "STRATEGIC\nGROWTH",
  description: {
    before:
      "Beyond capital injection, we partner directly with leadership teams to modernize operations and unlock new markets. ",
    highlight:
      "Hands-on governance and targeted bolt-on acquisitions accelerate sustainable EBITDA expansion",
    after: " across every stage of the holding period.",
  },
  topCard: {
    badge: "PERFORMANCE",
    value: "3.4",
    suffix: "x",
    label: "Average\nExit Multiple",
    bars: [35, 50, 45, 70, 60, 85, 100],
  },
  bottomCard: {
    value: "94",
    suffix: "%",
    label: "Portfolio\nRetention Rate",
    activeDots: 11,
    tags: ["Operational Scale", "M&A Execution", "Global Reach"],
  },
};

export const PortfolioHeaderData = {
  title: "Lorem Ispulumi",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti delectus blanditiis ex obcaecati officiis placeat dolorum nulla t",
};

export const PortfolioData: PortfolioItem[] = [
  {
    id: 1,
    label: "1 (5 cols)",
    desktopSpan: "md:col-span-5",
    category: "Industrial",
    title: "Project 1",
    description:
      "Modernização completa da linha de produção com automação preditiva, reduzindo gargalos operacionais e ampliando a capacidade instalada.",
    image: "/images/factory.png",
    link: "https://example.com/project-1",
  },
  {
    id: 2,
    label: "2 (4 cols)",
    desktopSpan: "md:col-span-4",
    category: "Logística",
    title: "Project 2",
    description:
      "Reestruturação da malha de distribuição regional com integração em tempo real e ganho expressivo de eficiência energética.",
    image: "/images/factory.png",
    link: "https://example.com/project-2",
  },
  {
    id: 3,
    label: "3 (3 cols)",
    desktopSpan: "md:col-span-3",
    category: "Energia",
    title: "Project 3",
    description:
      "Implementação de matriz limpa e monitoramento contínuo de indicadores ESG em todas as unidades fabris.",
    image: "/images/factory.png",
    link: "https://example.com/project-3",
  },
  {
    id: 4,
    label: "4 (4 cols)",
    desktopSpan: "md:col-span-4",
    category: "Tecnologia",
    title: "Project 4",
    description:
      "Plataforma proprietária de gestão operacional conectando chão de fábrica e tomada de decisão executiva.",
    image: "/images/factory.png",
    link: "https://example.com/project-4",
  },
  {
    id: 5,
    label: "5 (8 cols)",
    desktopSpan: "md:col-span-8",
    category: "Expansão Global",
    title: "Project 5",
    description:
      "Consolidação de operações internacionais por meio de aquisições estratégicas e padronização de governança.",
    image: "/images/factory.png",
    link: "https://example.com/project-5",
  },
];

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

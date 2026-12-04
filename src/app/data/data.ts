import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";

import type { PortfolioItem, ServiceCardItem, ServiceCard2Item } from "../types/types";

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

export const HeroData = {

  h1: "Sites *modernos* para marcas *modernas*",
  cardText: "Peça seu orçamento",
  description: "Websites que unem design, tecnologia e estratégia para transformar sua presença digital",
  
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
  h2: "Landing pages, sites e portfólios feitos para converter visitas em contatos.",
  cards: [
    {
      id: 1,
      variant: "yellow" as const,
      title: "Tudo em um só lugar.",
      text: "Design, desenvolvimento, SEO e hospedagem com uma equipe só, do conceito à publicação.",
    },
    {
      id: 2,
      variant: "teal" as const,
      title: "Feito para o seu negócio",
      text: "Entendemos seu público e o que o site precisa fazer por você antes de desenhar a primeira tela.",
    },
    {
      id: 3,
      variant: "orange" as const,
      title: "Rápido e sem complicação",
      text: "Projetos únicos e personalizados ou templates e pacotes para quando a agilidade conta.",
    },
  ],
};

export const AboutData = {
  h2: "Design, código e estratégia para quem quer mais do que estar online.",
  h3: "Criamos, publicamos e fazemos crescer a presença digital da sua marca.",
  p: "Somos uma agência com 3 anos de experiência em desenvolvimento web, front-end e web design. Temos prática em times, produtos e projetos digitais de diferentes escalas, e atendemos autônomos, startups, empresas e agências.",
};

export const ServicesData: ServiceCardItem[] = [
  {
    id: 1,
    title: "SITES E\nPÁGINAS",
    description: {
      before:
        "Landing pages, portfólios, sites comerciais e institucionais criados com identidade visual própria. ",
      highlight:
        "Cada projeto nasce do seu negócio, do seu público e do que o site precisa fazer por você.",
      after:
        " Trabalhamos com projetos únicos e personalizados ou com templates e pacotes, quando você precisa de agilidade.",
    },
    primaryStat: {
      value: "3",
      suffix: "+",
      label: "Anos de\nExperiência",
    },
    secondaryStat: {
      value: "4",
      suffix: "",
      label: "Perfis de\nClientes",
    },
    highlightStat: {
      prefix: "",
      value: "5",
      suffix: "",
      label: "Etapas do\nConceito ao Alcance",
    },
    activeVerticalBars: 5,
    activeHorizontalBars: 7,
  },
];

export const ServicesData2: ServiceCard2Item = {
  id: 2,
  eyebrow: "DEPOIS DO LANÇAMENTO",
  title: "APOIO E\nCRESCIMENTO",
  description: {
    before:
      "Cuidamos do que vem depois do lançamento: ajustes, auditoria de SEO, hospedagem e gerenciamento de domínio. ",
    highlight:
      "Assim o site continua rápido, atualizado e fácil de ser encontrado",
    after: ", sem que você precise se preocupar com a parte técnica.",
  },
  topCard: {
    badge: "SEO",
    value: "2",
    suffix: "",
    label: "Formatos:\nSob Medida\nou Pacote",
    bars: [35, 50, 45, 70, 60, 85, 100],
  },
  bottomCard: {
    value: "100",
    suffix: "%",
    label: "Responsivo\nWeb e Mobile",
    activeDots: 11,
    tags: ["SEO", "Hospedagem", "Domínio"],
  },
};

export const PortfolioHeaderData = {
  title: "Trabalho que aparece.",
  description:
    "Cada entrega combina uma identidade visual própria com uma experiência objetiva e responsiva.",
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
  contactLabel: "Envie sua ideia e peça um orçamento",
  socialLabel: "Social",
  supportText:
    "Design, desenvolvimento e estratégia em uma única experiência.",
};

export const Footer = {};

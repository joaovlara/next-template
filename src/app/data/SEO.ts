/**
 * Configuração de SEO global para o projeto.
 *
 * Como editar:
 * - Altere a constante `url` para refletir o domínio do seu site.
 * - Atualize `title` e `description` para o nome e descrição padrão do projeto.
 * - A constante `image` deriva da `url` e aponta para a imagem de preview (Open Graph/Twitter).
 * - Use este arquivo para manter consistência de metadados em todas as páginas.
 * - Para páginas dinâmicas, você pode importar `seoConfig` e sobrescrever os campos necessários.
 */

import type { Metadata } from "next";

// Variáveis globais
const url = "https://seudominio.com";
const title = "code.JOTA";
const description =
  "Criamos sites, landing pages e portfólios que unem design, tecnologia e estratégia para converter visitas em contatos. Peça seu orçamento.";
const image = `${url}/preview.jpg`;

export const seoConfig: Metadata = {
  title,
  description,
  keywords: [
    "criação de sites",
    "desenvolvimento de websites",
    "landing page",
    "web design",
    "site institucional",
    "site comercial",
    "portfólio online",
    "auditoria de SEO",
    "hospedagem de sites",
    "agência de desenvolvimento web",
    "presença digital",
  ],
  alternates: {
    canonical: url,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: title,
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
  authors: [{ name: "João Lara", url: "" }],
};

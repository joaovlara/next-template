import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Idealmente, puxe a URL base de uma variável de ambiente
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://seusite.com.br';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Bloqueie rotas privadas, painéis admin, APIs ou páginas de checkout/agradecimento
        disallow: ['/admin/', '/api/', '/dashboard/', '/obrigado'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
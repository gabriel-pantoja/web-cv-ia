/**
 * Endereço público do site, definido no build (`SITE_URL`). Sem ele não há
 * endereço canônico, sitemap nem prévia do link com endereço válido.
 */
export const siteUrl: string | undefined = process.env.SITE_URL || undefined;

/**
 * schema.org structured data for a page's <svelte:head>, as a ready-made script
 * tag for {@html}. "<" is escaped so text can never close the tag early.
 */
export function jsonLd(data: object): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

/** Article markup shared by the guides. */
export function articleLd(path: string, headline: string, description: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: `https://chessgpt.com${path}`,
    mainEntityOfPage: `https://chessgpt.com${path}`,
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    inLanguage: 'en',
    image: 'https://chessgpt.com/og.png',
    author: { '@type': 'Organization', name: 'chessgpt', url: 'https://chessgpt.com/' },
    publisher: { '@type': 'Organization', name: 'chessgpt', url: 'https://chessgpt.com/' }
  };
}

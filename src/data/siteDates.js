// Central source of dates for structured data (Article schema) across
// generated pages (food-lists, recipes, compare, foods, meal-plans).
//
// datePublished: the site's launch month (stable, honest — these are
//   evergreen reference pages, not dated news posts).
// dateModified: the build date. Because the site rebuilds on every deploy,
//   this stays genuinely current without faking per-page edit dates.
//
// Helper returns ISO strings ready for JSON-LD and <time datetime="">.

const PUBLISHED = '2026-05-01T00:00:00.000Z';

export const sitePublishedISO = PUBLISHED;
export const siteModifiedISO = new Date().toISOString();

// Convenience: an Article schema fragment to merge into a page's JSON-LD.
export function articleSchema({ title, description, url, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    ...(description ? { description } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: sitePublishedISO,
    dateModified: siteModifiedISO,
    author: { '@type': 'Organization', name: 'welanutria', url: 'https://welanutria.com/' },
    publisher: {
      '@type': 'Organization',
      name: 'welanutria',
      url: 'https://welanutria.com/',
      logo: { '@type': 'ImageObject', url: 'https://welanutria.com/img/og.png' },
    },
    ...(image ? { image } : {}),
  };
}

// Human-readable formatter for the visible <time> line.
export function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

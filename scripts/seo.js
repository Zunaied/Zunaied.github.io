/**
 * Build-time SEO generation.
 *
 * Crawlers that matter for sharing (LinkedIn, Slack, X, Facebook) never execute
 * JavaScript, so every tag here has to be in the served HTML — not injected by
 * React at runtime. This module is plain Node so `vite.config.js` can call it
 * during `transformIndexHtml`, and so it can also emit robots.txt and sitemap.xml.
 */
import { PERSON, SEO } from '../src/data/profile.js';

/** Resolve the absolute origin + base path the build is being published under. */
export function resolveSite({ siteUrl = SEO.siteUrl, base = '/' } = {}) {
  const origin = String(siteUrl).replace(/\/+$/, '');
  const basePath = base.startsWith('/') ? base : `/${base}`;
  const withSlash = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return {
    origin,
    base: withSlash,
    /** Absolute URL of the single indexable page. */
    canonical: `${origin}${withSlash}`,
    /** Absolute URL of a file living in public/. */
    asset: (file) => `${origin}${withSlash}${file}`,
  };
}

/**
 * schema.org graph. ProfilePage/Person is the shape Google documents for a
 * personal profile; sameAs is what lets it connect this page to the GitHub,
 * LinkedIn and Medium accounts as one identity.
 */
export function jsonLd(site) {
  const personId = `${site.canonical}#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: PERSON.fullName,
        givenName: PERSON.firstName,
        familyName: PERSON.lastName,
        jobTitle: PERSON.jobTitle,
        description: SEO.description,
        url: site.canonical,
        image: site.asset(PERSON.photoFile),
        email: `mailto:${PERSON.email}`,
        telephone: PERSON.phone,
        worksFor: { '@type': 'Organization', name: PERSON.employer.name, url: PERSON.employer.url },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: PERSON.alumniOf.name,
          url: PERSON.alumniOf.url,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.location.city,
          addressRegion: PERSON.location.region,
          addressCountry: PERSON.location.countryCode,
        },
        knowsAbout: SEO.knowsAbout,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
          credentialCategory: 'certification',
          url: PERSON.credly,
          recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
        },
        sameAs: [PERSON.github, PERSON.linkedin, PERSON.medium, PERSON.credly],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.canonical}#website`,
        url: site.canonical,
        name: `${PERSON.fullName} — Portfolio`,
        description: SEO.description,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.canonical}#webpage`,
        url: site.canonical,
        name: SEO.title,
        description: SEO.description,
        isPartOf: { '@id': `${site.canonical}#website` },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
        primaryImageOfPage: site.asset(SEO.ogImageFile),
        inLanguage: 'en',
      },
    ],
  };
}

/** Vite HtmlTagDescriptor list injected into <head>. */
export function seoTags(site) {
  const ogImage = site.asset(SEO.ogImageFile);
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });

  return [
    { tag: 'title', children: SEO.title, injectTo: 'head' },
    meta({ name: 'description', content: SEO.description }),
    meta({ name: 'author', content: PERSON.fullName }),
    // max-image-preview:large opts the photo into rich image results.
    meta({
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    }),
    meta({ name: 'theme-color', content: SEO.themeColor }),
    { tag: 'link', attrs: { rel: 'canonical', href: site.canonical }, injectTo: 'head' },

    // Open Graph — LinkedIn, Facebook, Slack.
    meta({ property: 'og:type', content: 'profile' }),
    meta({ property: 'og:site_name', content: `${PERSON.fullName} — Portfolio` }),
    meta({ property: 'og:title', content: SEO.title }),
    meta({ property: 'og:description', content: SEO.description }),
    meta({ property: 'og:url', content: site.canonical }),
    meta({ property: 'og:locale', content: SEO.locale }),
    meta({ property: 'og:image', content: ogImage }),
    meta({ property: 'og:image:alt', content: SEO.ogImageAlt }),
    meta({ property: 'profile:first_name', content: PERSON.firstName }),
    meta({ property: 'profile:last_name', content: PERSON.lastName }),

    // X/Twitter. "summary" not "summary_large_image": the source photo is
    // portrait, and a large card would centre-crop the face out of it.
    meta({ name: 'twitter:card', content: 'summary' }),
    meta({ name: 'twitter:title', content: SEO.title }),
    meta({ name: 'twitter:description', content: SEO.description }),
    meta({ name: 'twitter:image', content: ogImage }),
    meta({ name: 'twitter:image:alt', content: SEO.ogImageAlt }),

    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(jsonLd(site)),
      injectTo: 'head',
    },
  ];
}

/** One page, one URL: the section links are hash fragments, not separate URLs. */
export function sitemapXml(site, lastmod = new Date().toISOString().slice(0, 10)) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.canonical}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

export function robotsTxt(site) {
  return `User-agent: *
Allow: /

Sitemap: ${site.origin}${site.base}sitemap.xml
`;
}

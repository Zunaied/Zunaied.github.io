/**
 * Plain identity facts with no Vite-only syntax (crucially, no `import.meta.env`),
 * so the SEO plugin and build scripts can `import` this file under bare Node while
 * the app imports it through Vite. `content.js` layers base-path-aware asset URLs
 * on top; everything SEO-facing reads from here so the two can never drift.
 */

export const PERSON = {
  firstName: 'Rafee Zunaied',
  lastName: 'Tanna',
  fullName: 'Rafee Zunaied Tanna',
  jobTitle: 'Associate DevOps Engineer',
  tagline: 'Associate DevOps Engineer · AWS Certified · Cloud and AI Enthusiast',
  email: 'zunaiedrafee@gmail.com',
  phone: '+8801640882862',
  employer: { name: 'Tiger IT Bangladesh Ltd', url: 'https://www.tigerit.com' },
  alumniOf: { name: 'East West University', url: 'https://www.ewubd.edu' },
  location: { city: 'Dhaka', region: 'Dhaka Division', country: 'Bangladesh', countryCode: 'BD' },
  github: 'https://github.com/Zunaied',
  linkedin: 'https://linkedin.com/in/rafee-zunaied-tanna',
  medium: 'https://medium.com/@zunaiedrafee',
  credly: 'https://www.credly.com/badges/4f5ff4a7-8082-4e23-b338-a7796b954e52/public_url',
  // Resolved against the deploy base path in content.js and against the absolute
  // site URL in scripts/seo.js — never hardcode a leading slash on these.
  photoFile: 'profile.jpeg',
  resumeFile: 'Rafee-Zunaied-Tanna-Resume.pdf',
};

export const SEO = {
  // Overridden by SITE_URL at build time. No trailing slash.
  siteUrl: 'https://zunaied.github.io',
  // Kept under ~60 characters so Google shows it whole; the name leads because
  // that is the query most visitors actually type.
  title: 'Rafee Zunaied Tanna — DevOps Engineer, AWS Certified',
  // ~155 characters: long enough to earn the click, short enough not to be cut.
  description:
    'DevOps engineer in Dhaka, Bangladesh. AWS Certified Solutions Architect building cloud infrastructure, CI/CD pipelines and ML deployments at Tiger IT.',
  // Shown on social cards. Portrait source, so the card type is "summary".
  ogImageFile: 'profile.jpeg',
  ogImageAlt: 'Rafee Zunaied Tanna, Associate DevOps Engineer',
  locale: 'en_US',
  themeColor: '#0A0A0B',
  // Feeds schema.org knowsAbout — the topics this person is actually credible on.
  // (Google ignores <meta name="keywords">, so it is deliberately not emitted.)
  knowsAbout: [
    'DevOps',
    'Amazon Web Services',
    'Cloud Infrastructure',
    'Kubernetes',
    'Docker',
    'CI/CD',
    'Site Reliability Engineering',
    'Observability',
    'Prometheus',
    'Grafana',
    'Linux System Administration',
    'MLOps',
    'NVIDIA Triton Inference Server',
    'PostgreSQL',
    'Python',
  ],
};

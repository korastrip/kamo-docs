import type { Lang } from '../i18n';

type Label = { en: string; fr: string };

// Order of the documentation. Every slug is a file in src/content/docs/<slug>.mdx
// (English) and src/content/docs-fr/<slug>.mdx (French).
const sections: { title: Label; items: { slug: string; label: Label }[] }[] = [
  {
    title: { en: 'Getting Started', fr: 'Premiers pas' },
    items: [
      { slug: 'installation', label: { en: 'Installation', fr: 'Installation' } },
      { slug: 'configuration', label: { en: 'Configuration', fr: 'Configuration' } },
      { slug: 'directory-structure', label: { en: 'Directory Structure', fr: 'Structure des dossiers' } },
      { slug: 'deployment', label: { en: 'Deployment', fr: 'Déploiement' } },
    ],
  },
  {
    title: { en: 'The Basics', fr: 'Les bases' },
    items: [
      { slug: 'routing', label: { en: 'Routing', fr: 'Routage' } },
      { slug: 'middleware', label: { en: 'Middleware', fr: 'Middleware' } },
      { slug: 'controllers', label: { en: 'Controllers', fr: 'Contrôleurs' } },
      { slug: 'requests', label: { en: 'Requests', fr: 'Requêtes' } },
      { slug: 'responses', label: { en: 'Responses', fr: 'Réponses' } },
      { slug: 'views', label: { en: 'Views', fr: 'Vues' } },
      { slug: 'errors', label: { en: 'Error Handling & Logging', fr: 'Erreurs et logs' } },
    ],
  },
  {
    title: { en: 'Frontend', fr: 'Frontend' },
    items: [
      { slug: 'kamo-html', label: { en: 'KamoHTML', fr: 'KamoHTML' } },
      { slug: 'tailwind', label: { en: 'Tailwind CSS', fr: 'Tailwind CSS' } },
    ],
  },
  {
    title: { en: 'Security', fr: 'Sécurité' },
    items: [
      { slug: 'sessions', label: { en: 'Sessions', fr: 'Sessions' } },
      { slug: 'authentication', label: { en: 'Authentication', fr: 'Authentification' } },
      { slug: 'csrf', label: { en: 'CSRF Protection', fr: 'Protection CSRF' } },
      { slug: 'rate-limiting', label: { en: 'Rate Limiting', fr: 'Limitation de débit' } },
      { slug: 'hashing-encryption', label: { en: 'Hashing & Encryption', fr: 'Hachage et chiffrement' } },
      { slug: 'validation', label: { en: 'Validation', fr: 'Validation' } },
    ],
  },
  {
    title: { en: 'Database', fr: 'Base de données' },
    items: [
      { slug: 'database', label: { en: 'Getting Started', fr: 'Premiers pas' } },
      { slug: 'query-builder', label: { en: 'Query Builder', fr: 'Query builder' } },
      { slug: 'migrations', label: { en: 'Migrations', fr: 'Migrations' } },
      { slug: 'seeding', label: { en: 'Seeding', fr: 'Seeders' } },
    ],
  },
  {
    title: { en: 'Models', fr: 'Modèles' },
    items: [
      { slug: 'models', label: { en: 'Getting Started', fr: 'Premiers pas' } },
      { slug: 'relationships', label: { en: 'Relationships', fr: 'Relations' } },
    ],
  },
  {
    title: { en: 'Tooling', fr: 'Outils' },
    items: [
      { slug: 'cli', label: { en: 'Kamo CLI', fr: 'CLI Kamo' } },
      { slug: 'linux', label: { en: 'Linux Toolchain', fr: 'Toolchain Linux' } },
      { slug: 'contributing', label: { en: 'Contributing', fr: 'Contribuer' } },
    ],
  },
];

export function sidebarFor(lang: Lang) {
  return sections.map((s) => ({
    title: s.title[lang],
    items: s.items.map((i) => ({ slug: i.slug, label: i.label[lang] })),
  }));
}

export function flatSidebarFor(lang: Lang) {
  return sidebarFor(lang).flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })));
}

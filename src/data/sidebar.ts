// Order of the documentation. Every slug is a file in src/content/docs/<slug>.mdx.
export const sidebar: { title: string; items: { slug: string; label: string }[] }[] = [
  {
    title: 'Getting Started',
    items: [
      { slug: 'installation', label: 'Installation' },
      { slug: 'configuration', label: 'Configuration' },
      { slug: 'directory-structure', label: 'Directory Structure' },
      { slug: 'deployment', label: 'Deployment' },
    ],
  },
  {
    title: 'The Basics',
    items: [
      { slug: 'routing', label: 'Routing' },
      { slug: 'middleware', label: 'Middleware' },
      { slug: 'controllers', label: 'Controllers' },
      { slug: 'requests', label: 'Requests' },
      { slug: 'responses', label: 'Responses' },
      { slug: 'views', label: 'Views' },
      { slug: 'errors', label: 'Error Handling & Logging' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { slug: 'kamo-html', label: 'KamoHTML' },
      { slug: 'tailwind', label: 'Tailwind CSS' },
    ],
  },
  {
    title: 'Security',
    items: [
      { slug: 'sessions', label: 'Sessions' },
      { slug: 'authentication', label: 'Authentication' },
      { slug: 'csrf', label: 'CSRF Protection' },
      { slug: 'hashing-encryption', label: 'Hashing & Encryption' },
      { slug: 'validation', label: 'Validation' },
    ],
  },
  {
    title: 'Database',
    items: [
      { slug: 'database', label: 'Getting Started' },
      { slug: 'query-builder', label: 'Query Builder' },
      { slug: 'migrations', label: 'Migrations' },
      { slug: 'seeding', label: 'Seeding' },
    ],
  },
  {
    title: 'Models',
    items: [
      { slug: 'models', label: 'Getting Started' },
      { slug: 'relationships', label: 'Relationships' },
    ],
  },
  {
    title: 'Tooling',
    items: [
      { slug: 'cli', label: 'Kamo CLI' },
      { slug: 'linux', label: 'Linux Toolchain' },
      { slug: 'contributing', label: 'Contributing' },
    ],
  },
];

export const flatSidebar = sidebar.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })));

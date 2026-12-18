// English is the default language and lives at the root; French lives under /fr.
export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** The page path without the .html that build.format 'file' adds at build time. */
export function cleanPath(url: URL): string {
  return url.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
}

export function langFromUrl(url: URL): Lang {
  const path = cleanPath(url);
  return path === '/fr' || path.startsWith('/fr/') ? 'fr' : 'en';
}

/** Prefixes a site path for a language: localePath('fr', '/docs/routing') -> '/fr/docs/routing'. */
export function localePath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** The same page in the other language. */
export function switchPath(url: URL, to: Lang): string {
  const path = cleanPath(url);
  const bare = path === '/fr' ? '/' : path.startsWith('/fr/') ? path.slice(3) : path;
  return localePath(to, bare || '/');
}

export const ui = {
  en: {
    'nav.docs': 'Docs',
    'nav.example': 'Example',
    'nav.github': 'GitHub',
    'nav.getStarted': 'Get started',
    'nav.openMenu': 'Open navigation',
    'nav.home': 'Kamo home',
    'nav.language': 'Language',
    'theme.toggle': 'Toggle dark mode',
    'search.button': 'Search',
    'search.placeholder': 'Search the documentation',
    'search.hint': 'Type to search the docs.',
    'search.none': 'No results for',
    'search.unavailable': 'Search is available in the built site (npm run build && npm run preview).',
    'search.copy': 'Copy',
    'search.copied': 'Copied',
    'docs.onThisPage': 'On this page',
    'docs.previous': 'Previous',
    'docs.next': 'Next',
    'docs.edit': 'Edit this page on GitHub',
    'docs.navLabel': 'Documentation',
    'code.copy': 'Copy command',
    'footer.tagline': 'A web framework for Objective-C. Built on Foundation, runs on macOS and Linux.',
    'footer.license': 'MIT License · Kamo is an independent open source project.',
    'footer.docs': 'Docs',
    'footer.guides': 'Guides',
    'footer.project': 'Project',
    'meta.description':
      'Kamo is a small, batteries-included web framework for Objective-C. Routing, controllers, views, a SQLite ORM, sessions, auth and validation, on macOS and Linux.',
  },
  fr: {
    'nav.docs': 'Docs',
    'nav.example': 'Exemple',
    'nav.github': 'GitHub',
    'nav.getStarted': 'Commencer',
    'nav.openMenu': 'Ouvrir la navigation',
    'nav.home': 'Accueil Kamo',
    'nav.language': 'Langue',
    'theme.toggle': 'Basculer le mode sombre',
    'search.button': 'Rechercher',
    'search.placeholder': 'Rechercher dans la documentation',
    'search.hint': 'Tapez pour chercher dans la doc.',
    'search.none': 'Aucun résultat pour',
    'search.unavailable': 'La recherche fonctionne sur le site compilé (npm run build && npm run preview).',
    'search.copy': 'Copier',
    'search.copied': 'Copié',
    'docs.onThisPage': 'Sur cette page',
    'docs.previous': 'Précédent',
    'docs.next': 'Suivant',
    'docs.edit': 'Modifier cette page sur GitHub',
    'docs.navLabel': 'Documentation',
    'code.copy': 'Copier la commande',
    'footer.tagline': 'Un framework web pour Objective-C. Construit sur Foundation, tourne sur macOS et Linux.',
    'footer.license': 'Licence MIT · Kamo est un projet open source indépendant.',
    'footer.docs': 'Docs',
    'footer.guides': 'Guides',
    'footer.project': 'Projet',
    'meta.description':
      'Kamo est un petit framework web complet pour Objective-C : routage, contrôleurs, vues, ORM SQLite, sessions, authentification et validation, sur macOS et Linux.',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

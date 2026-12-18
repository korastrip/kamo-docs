# Kamo documentation

Source of the website and documentation for [Kamo](https://github.com/korastrip/Kamo), a web framework for Objective-C.

Built with [Astro](https://astro.build), Tailwind CSS and [Pagefind](https://pagefind.app) for search. Deployed on Cloudflare Pages.

## Development

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # static site + search index in dist/
pnpm preview
```

## Writing docs

Pages live in `src/content/docs/<slug>.mdx` and are ordered by `src/data/sidebar.ts`.
Each page has a `title` and a one-sentence `description` in its frontmatter. Use `##` and
`###` headings (they build the "On this page" list) and fenced code blocks with a language
(`objc`, `sh`, `kamo`, `cmake`, `dotenv`…) and an optional `title="path/to/file.m"`.

```mdx
import Callout from '../../components/Callout.astro';

<Callout type="note">Notes, tips (`tip`) and warnings (`warning`).</Callout>
```

## Deployment

```sh
pnpm run deploy   # builds and uploads dist/ with wrangler to the kamo-docs Pages project
```

## License

MIT

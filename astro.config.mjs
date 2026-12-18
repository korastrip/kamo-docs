import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kamo.molly.moe',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  build: { format: 'file' },
  integrations: [mdx(), sitemap({ filter: (page) => !page.endsWith('/og') })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-default' },
      langAlias: { kamo: 'blade', m: 'objective-c', h: 'objective-c' },
      wrap: false,
      transformers: [
        {
          name: 'kamo-code-figure',
          // ```objc title="start/routes.m" -> <figure class="code-figure"><figcaption>…</figcaption><pre>…</pre></figure>
          root(root) {
            const raw = this.options.meta?.__raw ?? '';
            const title = raw.match(/title="([^"]+)"/)?.[1] ?? this.options.lang;
            root.children = [
              {
                type: 'element',
                tagName: 'figure',
                properties: { class: 'code-figure' },
                children: [
                  {
                    type: 'element',
                    tagName: 'figcaption',
                    properties: {},
                    children: [{ type: 'element', tagName: 'span', properties: { class: 'code-title' }, children: [{ type: 'text', value: title }] }],
                  },
                  ...root.children,
                ],
              },
            ];
          },
        },
      ],
    },
  },
  vite: { plugins: [tailwindcss()] },
});

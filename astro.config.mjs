// Markdown pipeline (version kept in step with astro in package.json)
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import rehypeExternalLinks from 'rehype-external-links';
import Icons from 'unplugin-icons/vite';

// https://astro.build/config
export default defineConfig({
  // Where the site is published. If you ever move it to a project page
  // (https://alexandroskon.github.io/<repo>/), set base to '/<repo>'.
  site: 'https://alexandroskon.github.io',
  base: '',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  integrations: [react(), mdx()],
  vite: {
    // Icons: each `~icons/<collection>/<name>` import becomes an inline SVG.
    plugins: [tailwindcss(), Icons({ compiler: 'astro' })],
    resolve: {
      alias: {
        '@components': '/src/components',
        '@layouts': '/src/layouts',
        '@styles': '/src/styles',
        '@config': '/src/config',
        '@utils': '/src/utils',
        '@data': '/src/data',
      },
    },
    build: {
      rollupOptions: {
        output: {
          assetFileNames: '_s/[hash][extname]',
          chunkFileNames: '_s/[hash].js',
          entryFileNames: '_s/[hash].js',
        },
      },
    },
  },
  markdown: {
    processor: unified({
      // LaTeX: $inline$ and $$display$$ maths, rendered to HTML at build time by KaTeX
      remarkPlugins: [remarkMath],
      // Open external links in a new tab
      rehypePlugins: [
        rehypeKatex,
        [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      ],
    }),
    syntaxHighlight: 'shiki',
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://andrewjerry.github.io',
  output: 'static',
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "font-src 'self'",
        "img-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
  build: { inlineStylesheets: 'never' },
});

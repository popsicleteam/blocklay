import tailwind from 'tailwindcss-bun-plugin';

await Bun.build({
  entrypoints: ['packages/gui/src/index.html'],
  outdir: 'dist',
  root: 'packages/gui/src',
  splitting: true,
  plugins: [tailwind],
  env: 'PUBLIC_*',
  minify: Bun.env.NODE_ENV === 'production',
  define: {},
  footer: `// built ${new Date().toISOString()}`,
  drop: ['console'],
});

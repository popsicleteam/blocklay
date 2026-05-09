import tailwind from './tailwind-plugin';

await Bun.build({
  entrypoints: ['./src/index.html'],
  outdir: '../../dist',
  target: 'browser',
  format: 'esm',
  splitting: true,
  plugins: [tailwind],
  env: 'PUBLIC_*',
  minify: true,
  define: {},
  footer: `// built ${new Date().toISOString()}`,
  drop: ['console'],
});

import { name, version } from './package.json';

export default {
  app: {
    version,
    identifier: `${name}.popsicle.team`,
    name: name.replace(/^\w/, (c) => c.toUpperCase()),
  },
  runtime: {
    exitOnLastWindowClosed: true,
  },
  build: {
    bun: {
      entrypoint: 'packages/app/bun/main.js',
      naming: {
        entry: '[dir]/index.[ext]', // 必须是 index.js
      },
      minify: Bun.env.NODE_ENV === 'production',
    },
    copy: {
      dist: 'views/mainview',
    },
    mac: {
      bundleCEF: false,
    },
    linux: {
      bundleCEF: false,
    },
    win: {
      bundleCEF: false,
    },
  },
};

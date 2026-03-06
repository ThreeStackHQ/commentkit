const esbuild = require('esbuild');

esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  outfile: 'dist/widget.js',
  format: 'iife',
  globalName: 'CommentKit',
  target: 'es2017',
  minify: process.argv.includes('--prod'),
  sourcemap: !process.argv.includes('--prod'),
}).catch(() => process.exit(1));

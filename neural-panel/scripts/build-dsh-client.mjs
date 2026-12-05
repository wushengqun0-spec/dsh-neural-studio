import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '..')
const ENTRY = path.join(ROOT, 'web', 'src', 'dshClientEntry.tsx')
const CSS_PATH = path.join(ROOT, 'web', 'src', 'styles.css')
const OUT_FILE = path.resolve(ROOT, '..', 'dsh-neural-studio', 'client.js')

function scopeStudioCss(raw) {
  return raw
    .replace(/:root\s*\{/, '.ns-studio-root-vars {')
    .replace(/^\*\s*\{/m, '.ns-studio-root, .ns-studio-root *, .ns-studio-root *::before, .ns-studio-root *::after {')
    .replace(/html\s*,\s*body\s*,\s*#root\s*\{/, '.ns-studio-root-standalone-only {')
}

const JSX_RUNTIME_SHIM = `
import * as React from 'react';
export const Fragment = React.Fragment;
function create(type, config, maybeKey) {
  if (maybeKey !== undefined) {
    return React.createElement(type, Object.assign({}, config, { key: maybeKey }));
  }
  return React.createElement(type, config);
}
export const jsx = create;
export const jsxs = create;
export const jsxDEV = create;
`

const jsxShimPlugin = {
  name: 'dsh-react-jsx-shim',
  setup(build) {
    build.onResolve({ filter: /^react\/jsx-(dev-)?runtime$/ }, () => ({
      path: 'dsh-react-jsx-shim',
      namespace: 'dsh-jsx-shim',
    }))
    build.onLoad({ filter: /.*/, namespace: 'dsh-jsx-shim' }, () => ({
      contents: JSX_RUNTIME_SHIM,
      loader: 'js',
    }))
  },
}

const rawCss = fs.readFileSync(CSS_PATH, 'utf8')
const scopedCss = scopeStudioCss(rawCss)

const result = await esbuild.build({
  entryPoints: [ENTRY],
  bundle: true,
  write: false,
  platform: 'browser',
  target: 'es2022',
  format: 'cjs',
  jsx: 'automatic',
  external: ['react'],
  minify: true,
  legalComments: 'none',
  define: {
    'process.env.NODE_ENV': '"production"',
    __DSH_STUDIO_CSS__: JSON.stringify(scopedCss),
  },
  plugins: [jsxShimPlugin],
})

const cjsCode = result.outputFiles[0].text
const wrapped = `(() => {
  try {
    /* 神经 · 创作台 (dsh-neural-studio) DeepSeek Harness 原生客户端挂载模块 */
    window.__ModuleLoader__.load({
      id: "dsh-neural-studio",
      factory: (require) => {
        var module = { exports: {} };
        var exports = module.exports;
        Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
${cjsCode}
        return module.exports;
      },
    });
  } catch (err) {
    console.warn("[AI Client Sandbox] dsh-neural-studio runtime error:", err);
  }
})();
`

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, wrapped, 'utf8')
const kb = (Buffer.byteLength(wrapped, 'utf8') / 1024).toFixed(1)
console.log(`Built DSH native client bundle -> ${OUT_FILE} (${kb} KB)`)

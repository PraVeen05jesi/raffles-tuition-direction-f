import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import React from 'react'
import { renderToString } from 'react-dom/server'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const manifestPath = path.join(distDir, '.vite', 'manifest.json')
const indexPath = path.join(distDir, 'index.html')

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))

const assetMapPlugin = {
  name: 'vite-manifest-assets',
  setup(b) {
    b.onLoad({ filter: /\.(png|jpe?g|webp|svg|woff2)$/i }, (args) => {
      const rel = path.relative(root, args.path).split(path.sep).join('/')
      const entry = manifest[rel]
      if (!entry?.file) {
        throw new Error(`Asset missing from Vite manifest: ${rel}`)
      }
      return {
        contents: `export default ${JSON.stringify('/' + entry.file)}`,
        loader: 'js',
      }
    })
  },
}

const outFile = path.join(distDir, '.prerender-bundle.cjs')
await build({
  entryPoints: [path.join(root, 'src', 'App.tsx')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  jsx: 'automatic',
  outfile: outFile,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  plugins: [assetMapPlugin],
})

const { App } = await import(pathToFileURL(outFile).href)
const html = renderToString(React.createElement(App))
fs.rmSync(outFile, { force: true })

const template = fs.readFileSync(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html')
}

let finalHtml = template.replace(marker, `<div id="root">${html}</div>`)

// Inline the built CSS stylesheet into <head> so first paint needs zero render-blocking CSS
// requests and dist/index.html comfortably clears the 30 KB prerender guard.
const cssMatch = finalHtml.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (cssMatch) {
  const cssPath = path.join(distDir, cssMatch[1].replace(/^\//, ''))
  if (fs.existsSync(cssPath)) {
    const css = fs.readFileSync(cssPath, 'utf8')
    finalHtml = finalHtml.replace(cssMatch[0], `<style>${css}</style>`)
  }
}

fs.writeFileSync(indexPath, finalHtml, 'utf8')

const size = Buffer.byteLength(finalHtml, 'utf8')
console.log(`Prerendered dist/index.html (${size} bytes)`)
if (size < 30 * 1024) {
  throw new Error(`Prerender guard failed: dist/index.html is ${size} bytes (< 30 KB)`)
}

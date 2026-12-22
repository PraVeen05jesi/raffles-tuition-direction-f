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

const factsOut = path.join(distDir, '.sitefacts-bundle.cjs')
await build({
  entryPoints: [path.join(root, 'src', 'siteFacts.ts')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: factsOut,
})

const { App } = await import(pathToFileURL(outFile).href)
const { SITE_FACTS } = await import(pathToFileURL(factsOut).href)
const html = renderToString(React.createElement(App))
fs.rmSync(outFile, { force: true })
fs.rmSync(factsOut, { force: true })

// Build JSON-LD from src/siteFacts.ts so structured data never drifts from visible facts.
// Intentionally omits Review, AggregateRating, FAQPage, priceValidUntil, and empty sameAs.
const orgId = `${SITE_FACTS.domain}/#organization`
const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: SITE_FACTS.address.streetAddress,
  addressLocality: SITE_FACTS.address.addressLocality,
  postalCode: SITE_FACTS.address.postalCode,
  addressCountry: SITE_FACTS.address.addressCountry,
}

const orgBlock = {
  '@type': 'EducationalOrganization',
  '@id': orgId,
  name: SITE_FACTS.name,
  alternateName: SITE_FACTS.alternateName,
  url: `${SITE_FACTS.domain}/`,
  logo: `${SITE_FACTS.domain}${SITE_FACTS.logoPath}`,
  image: `${SITE_FACTS.domain}${SITE_FACTS.ogImagePath}`,
  description: SITE_FACTS.description,
  telephone: SITE_FACTS.telephone,
  email: SITE_FACTS.email,
  address: postalAddress,
  areaServed: SITE_FACTS.areaServed,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SITE_FACTS.openingHours.dayOfWeek,
      opens: SITE_FACTS.openingHours.opens,
      closes: SITE_FACTS.openingHours.closes,
    },
  ],
  ...(SITE_FACTS.sameAs.length > 0 ? { sameAs: [...SITE_FACTS.sameAs] } : {}),
}

const courseBlocks = SITE_FACTS.courses.map((course) => ({
  '@type': 'Course',
  name: course.name,
  description: `${course.educationalLevel} Tamil tuition in ${SITE_FACTS.address.addressLocality}, aligned with MOE and Cambridge syllabus. ${course.maximumAttendeeCapacity} students per class.`,
  provider: { '@id': orgId },
  educationalLevel: course.educationalLevel,
  teaches: [...course.teaches],
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: course.courseMode,
    location: {
      '@type': 'Place',
      name: SITE_FACTS.name,
      address: postalAddress,
    },
    courseSchedule: {
      '@type': 'Schedule',
      repeatFrequency: 'P1W',
      byDay: course.byDay,
      startTime: course.startTime,
      endTime: course.endTime,
      scheduleTimezone: 'Asia/Singapore',
    },
    maximumAttendeeCapacity: course.maximumAttendeeCapacity,
  },
  offers: {
    '@type': 'Offer',
    price: course.price,
    priceCurrency: course.priceCurrency,
    url: course.url,
  },
}))

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [orgBlock, ...courseBlocks],
})

const template = fs.readFileSync(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html')
}

let finalHtml = template.replace(marker, `<div id="root">${html}</div>`)
finalHtml = finalHtml.replace(
  '<!-- JSON_LD_PLACEHOLDER -->',
  `<script type="application/ld+json">${jsonLd}</script>`,
)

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

// Generate dist/sitemap.xml from SITE_FACTS.routes with build-time lastmod
const buildDate = new Date().toISOString().slice(0, 10)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITE_FACTS.routes
  .map(
    (route) => `  <url>
    <loc>${SITE_FACTS.domain}${route}</loc>
    <lastmod>${buildDate}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

const size = Buffer.byteLength(finalHtml, 'utf8')
console.log(`Prerendered dist/index.html (${size} bytes)`)
console.log(`Generated dist/sitemap.xml (lastmod=${buildDate}, routes=${SITE_FACTS.routes.length})`)
if (size < 30 * 1024) {
  throw new Error(`Prerender guard failed: dist/index.html is ${size} bytes (< 30 KB)`)
}

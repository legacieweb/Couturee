import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { products } from '../src/data/products.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const dist = join(root, 'dist')
const origin = 'https://shabil.iyonicorp.com'
const template = await readFile(join(dist, 'products', 'index.html'), 'utf8')
const productSlug = (name) => name
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

const truncate = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength - 1).trim()}…`
}

const replaceMeta = (html, attribute, key, content) => {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`)
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}">`
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `${tag}\n  </head>`)
}

const replaceTwitterMeta = (html, key, content) => {
  const pattern = new RegExp(`<meta\\s+(?:name|property)="${key}"[^>]*>`)
  const tag = `<meta name="${key}" content="${escapeHtml(content)}">`
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `${tag}\n  </head>`)
}

const ensureMeta = (html, attribute, key, content) => replaceMeta(html, attribute, key, content)

const replaceTitle = (html, title) => html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)

const replaceCanonical = (html, url) => {
  const tag = `<link rel="canonical" href="${escapeHtml(url)}">`
  return /<link\s+rel="canonical"/.test(html)
    ? html.replace(/<link\s+rel="canonical"[^>]*>/, tag)
    : html.replace('</head>', `${tag}\n  </head>`)
}

const getPriceRange = (product) => {
  const prices = product.variants.flatMap((variant) => variant.prices || [])
  return { low: Math.min(...prices), high: Math.max(...prices) }
}

for (const product of products) {
  const slug = productSlug(product.name)
  const slugWithId = `${slug}-${product.id}`
  const url = `${origin}/products/${slug}`
  const title = `${product.name} | Shabil`
  const description = truncate(product.description || 'Shop the Shabil fashion collection online.', 160)
  const image = product.images?.[0] || `${origin}/og-image.jpg`
  const prices = getPriceRange(product)
  const priceLabel = prices.low === prices.high
    ? `$${prices.low.toLocaleString()}`
    : `$${prices.low.toLocaleString()} - $${prices.high.toLocaleString()}`
  const metadataDescription = `${description} Price: ${priceLabel}`
  const inStock = product.variants.some((variant) =>
    variant.stocks?.some((stock) => Number(stock) > 0)
  )

  let html = template
  html = replaceTitle(html, title)
  html = replaceMeta(html, 'name', 'title', title)
  html = replaceMeta(html, 'name', 'description', description)
  html = replaceMeta(html, 'name', 'keywords', `${product.name}, ${product.category}, Shabil, fashion`)
  html = replaceMeta(html, 'name', 'robots', 'index, follow')
  html = replaceMeta(html, 'property', 'og:type', 'product')
  html = replaceMeta(html, 'property', 'og:url', url)
  html = replaceMeta(html, 'property', 'og:title', title)
  html = replaceMeta(html, 'property', 'og:description', metadataDescription)
  html = replaceMeta(html, 'property', 'og:image', image)
  html = ensureMeta(html, 'property', 'og:image:alt', product.name)
  html = ensureMeta(html, 'property', 'og:site_name', 'Shabil')
  html = ensureMeta(html, 'property', 'product:price:amount', String(prices.low))
  html = ensureMeta(html, 'property', 'product:price:currency', 'USD')
  html = replaceTwitterMeta(html, 'twitter:card', 'summary_large_image')
  html = replaceTwitterMeta(html, 'twitter:url', url)
  html = replaceTwitterMeta(html, 'twitter:title', title)
  html = replaceTwitterMeta(html, 'twitter:description', metadataDescription)
  html = replaceTwitterMeta(html, 'twitter:image', image)
  html = ensureMeta(html, 'name', 'twitter:image:alt', product.name)
  html = replaceCanonical(html, url)
  const firstImageIndex = product.variants[0]?.imageIndex
  const coverImage = Number.isInteger(firstImageIndex) && product.images?.[firstImageIndex]
    ? product.images[firstImageIndex]
    : product.images?.[0]
  if (coverImage) {
    html = html.replace('</head>', `<link rel="preload" as="image" href="${escapeHtml(coverImage)}" fetchpriority="high">\n  </head>`)
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description,
    image: product.images,
    category: product.category,
    sku: String(product.id),
    brand: {
      '@type': 'Brand',
      name: 'Shabil',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: prices.low,
      highPrice: prices.high,
      offerCount: product.variants.length,
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url,
    },
  }

  const jsonLdScript = `<script type="application/ld+json" data-seo-jsonld>${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`
  html = html.replace('</head>', `${jsonLdScript}\n  </head>`)

  for (const routeKey of new Set([slug, slugWithId, String(product.id)])) {
    const outputDir = join(dist, 'products', routeKey)
    await mkdir(outputDir, { recursive: true })
    await writeFile(join(outputDir, 'index.html'), html)
  }
}

console.log(`Generated SEO pages for ${products.length} products.`)

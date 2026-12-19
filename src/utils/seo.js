import { productUrl } from './productUrl'

const DEFAULT_SEO = {
  title: 'Shabil | Shop Fashion Online',
  description: 'Discover and shop the Shabil fashion collection online, with delivery options available at checkout.',
  keywords: 'Shabil, Kenyan Fashion, Shop Fashion Online Kenya, Online Clothing Store, Nairobi Fashion, Dresses, Evening Wear',
  image: 'https://shabil.iyonicorp.com/og-image.jpg',
}

const truncate = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength - 1).trim()}…`
}

const setMeta = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

const setLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

const removeMeta = (attribute, key) => {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove()
}

const setJsonLd = (data) => {
  let element = document.head.querySelector('script[data-seo-jsonld]')
  if (!element) {
    element = document.createElement('script')
    element.type = 'application/ld+json'
    element.setAttribute('data-seo-jsonld', '')
    document.head.appendChild(element)
  }
  element.textContent = JSON.stringify(data)
}

const getPriceRange = (product) => {
  const prices = product.variants.flatMap((variant) => variant.prices || [])
  return {
    low: Math.min(...prices),
    high: Math.max(...prices),
  }
}

export const applyProductSeo = (product) => {
  const url = `${window.location.origin}${productUrl(product)}`
  const title = `${product.name} | Shabil`
  const description = truncate(product.description || DEFAULT_SEO.description, 160)
  const image = product.images?.[0] || DEFAULT_SEO.image
  const prices = getPriceRange(product)
  const priceLabel = prices.low === prices.high
    ? `$${prices.low.toLocaleString()}`
    : `$${prices.low.toLocaleString()} - $${prices.high.toLocaleString()}`
  const metadataDescription = `${description} Price: ${priceLabel}`
  const inStock = product.variants.some((variant) =>
    variant.stocks?.some((stock) => Number(stock) > 0)
  )

  document.title = title
  setMeta('name', 'title', title)
  setMeta('name', 'description', description)
  setMeta('name', 'keywords', `${product.name}, ${product.category}, Shabil, fashion`)
  setMeta('name', 'robots', 'index, follow')
  setMeta('property', 'og:type', 'product')
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', metadataDescription)
  setMeta('property', 'og:image', image)
  setMeta('property', 'og:image:alt', product.name)
  setMeta('property', 'og:site_name', 'Shabil')
  setMeta('property', 'product:price:amount', String(prices.low))
  setMeta('property', 'product:price:currency', 'USD')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:url', url)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', metadataDescription)
  setMeta('name', 'twitter:image', image)
  setMeta('name', 'twitter:image:alt', product.name)
  setLink('canonical', url)

  setJsonLd({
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
  })
}

export const resetPageSeo = () => {
  document.title = DEFAULT_SEO.title
  setMeta('name', 'title', DEFAULT_SEO.title)
  setMeta('name', 'description', DEFAULT_SEO.description)
  setMeta('name', 'keywords', DEFAULT_SEO.keywords)
  setMeta('name', 'robots', 'index, follow')
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:url', window.location.origin)
  setMeta('property', 'og:title', DEFAULT_SEO.title)
  setMeta('property', 'og:description', DEFAULT_SEO.description)
  setMeta('property', 'og:image', DEFAULT_SEO.image)
  setMeta('property', 'og:image:alt', 'Shabil fashion collection')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:url', window.location.origin)
  setMeta('name', 'twitter:title', DEFAULT_SEO.title)
  setMeta('name', 'twitter:description', DEFAULT_SEO.description)
  setMeta('name', 'twitter:image', DEFAULT_SEO.image)
  setMeta('name', 'twitter:image:alt', 'Shabil fashion collection')
  removeMeta('property', 'product:price:amount')
  removeMeta('property', 'product:price:currency')
  setLink('canonical', window.location.origin)
  document.head.querySelector('script[data-seo-jsonld]')?.remove()
}

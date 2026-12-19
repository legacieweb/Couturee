export const productSlug = (name) => name
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

export const productUrl = (product) =>
  `/products/${productSlug(product.name)}`

export const displayProductName = (name, maxWords = 10) => {
  const words = name.trim().split(/\s+/)
  return words.length > maxWords ? `${words.slice(0, maxWords).join(' ')}…` : name
}

export const productSlug = (name) => name
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

export const productUrl = (product) =>
  `/products/${productSlug(product.name)}-${product.id}`

import data from '../data/product.json'

export const d = data

const fmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: data.site.currency || 'USD',
})

export const money = (n) => fmt.format(Number(n) || 0)

/** Replace {price} and {contactEmail} tokens in any content string. */
export function t(str = '') {
  return String(str)
    .replaceAll('{price}', money(data.pricing.price))
    .replaceAll('{contactEmail}', data.site.contactEmail)
}

export const hasPlaceholder = (s = '') => /\[[^\]]+\]/.test(String(s))
export const isUnset = (s = '') => !s || hasPlaceholder(s) || /X{4,}|CONVERSION_LABEL/.test(s)

export const offerById = (id) => data.offers.items.find((o) => o.id === id) || data.offers.items[0]

export function checkoutUrlFor(offer, qty) {
  const raw = offer?.checkoutUrl || data.checkout.url
  if (isUnset(raw)) return null
  return raw.replaceAll('{qty}', String(qty)).replaceAll('{offer}', offer?.id || '')
}

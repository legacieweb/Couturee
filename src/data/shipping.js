export const deliveryCountries = [
  { value: 'usa', label: 'United States', flag: '🇺🇸' },
  { value: 'canada', label: 'Canada', flag: '🇨🇦' },
  { value: 'uk', label: 'United Kingdom', flag: '🇬🇧' },
  { value: 'uae', label: 'United Arab Emirates', flag: '🇦🇪' },
  { value: 'germany', label: 'Germany', flag: '🇩🇪' },
  { value: 'france', label: 'France', flag: '🇫🇷' },
  { value: 'japan', label: 'Japan', flag: '🇯🇵' },
]

export const deliveryEstimate = '3-7 days'
export const shippingTimes = Object.fromEntries(
  deliveryCountries.map(({ value }) => [value, deliveryEstimate])
)

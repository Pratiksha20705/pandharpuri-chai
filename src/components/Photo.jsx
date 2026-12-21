import { px } from '../data/imageData.js'

// फोटो लोड न झाल्यास स्थानिक चित्र दिसते
export default function Photo({ id, width = 600, fallback = 'images/masala.svg', alt, ...rest }) {
  return <img {...rest} alt={alt} src={id ? px(id, width) : fallback} loading={rest.loading ?? 'lazy'} decoding="async"
    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback }} />
}

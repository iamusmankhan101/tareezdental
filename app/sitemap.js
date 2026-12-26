import { live, products, siteUrl } from '../lib/site.mjs'

export const dynamic = 'force-static'
const PAGES = ['', 'about/', 'products/', 'laboratory/', 'quality/', 'how-it-works/', 'contact/', 'faqs/', 'privacy/', 'cookies/', 'terms/']
export default () => live ? [...PAGES, ...products.map(p => `products/${p.slug}/`)].map(path => ({ url: `${siteUrl}/${path}` })) : []

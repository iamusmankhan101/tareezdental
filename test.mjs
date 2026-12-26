// npm test: the launch gate lets nothing unconfirmed through
import assert from 'node:assert'
import config from './site.config.mjs'
import { LABELS, missing, visibleProducts } from './lib/site.mjs'

for (const k of [...Object.keys(config.facts), ...Object.keys(config.optional)]) assert(LABELS[k], `no label for ${k}`)

const ready = structuredClone(config)
for (const k in ready.facts) ready.facts[k] = 'x'
for (const k in ready.signOff) ready.signOff[k] = true
for (const k in ready.photos) ready.photos[k].cleared = true
ready.products.forEach((p, i) => { p.confirmed = i < 3; p.materials = i < 3 ? 'x' : null })
assert.deepEqual(missing(ready), [])
assert.equal(visibleProducts(ready, true).length, 3)
assert.equal(visibleProducts(ready, false).length, 10)

const without = change => { const c = structuredClone(ready); change(c); return missing(c) }
assert.deepEqual(without(c => { c.facts.companyNumber = null }), ['company number'])
assert.equal(without(c => { c.products[0].materials = null }).length, 1)
assert.equal(without(c => { c.products[0].confirmed = false }).length, 1)
assert.equal(without(c => { c.photos.lab.cleared = false }).length, 1)
assert.equal(without(c => { c.signOff[Object.keys(c.signOff)[0]] = false }).length, 1)

// Only the brief's nine colours may appear in the stylesheet
const css = (await import('node:fs')).readFileSync(new URL('./app/globals.css', import.meta.url), 'utf8').replace(/url\([^)]*\)/g, '')
const palette = ['#0B2545', '#0F766E', '#C9A227', '#FFFFFF', '#FFF', '#EEF5F7', '#1F2933', '#5B6B7B', '#1E8E5A', '#B42318']
// Header, contact strip and Home banner only, at the owner's request: named once, used nowhere else
const banner = ['#5B63B7', '#4C6FB9', '#3F78BA', '#1FB5C9', '#4352B5', '#07808F', '#F8F8F8']
for (const hex of banner) assert.equal(css.split(hex).length, 2, `${hex} must appear once`)
for (const rule of css.split('}')) if (/var\(--(violet|blue|sky|cyan|indigo|lagoon|strip)\)/.test(rule)) assert.match(rule, /header|nav a|\.info|\.hero/, `banner colour used elsewhere: ${rule}`)
for (const hex of css.match(/#[0-9a-f]{3,8}\b/gi)) assert([...palette, ...banner].includes(hex.toUpperCase()), `${hex} is not in the brief's palette`)
for (const rgb of css.match(/rgba?\([^)]*\)/g)) assert(rgb.startsWith('rgba(11,37,69,'), `${rgb} is not see-through navy`)
// Only the brief's two fonts
assert.deepEqual([...new Set([...css.matchAll(/font-family:("?[\w ]+"?);/g)].map(m => m[1].replaceAll('"', '')))].sort(), ['Montserrat', 'Open Sans'])
assert.doesNotMatch(css, /Inter\b|Poppins|Playfair|Georgia/)
console.log('ok')

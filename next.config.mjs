import config from './site.config.mjs'
import { live, missing } from './lib/site.mjs'

const gaps = live ? missing(config) : []
if (gaps.length) {
  console.error(`Not ready to go live. Still needed:\n${gaps.map(g => `  - ${g}`).join('\n')}`)
  process.exit(1)
}

export default { output: 'export', trailingSlash: true }

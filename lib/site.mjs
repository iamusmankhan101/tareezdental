// Server-side only: importing this from a client component would ship unconfirmed details to the browser.
import config from '../site.config.mjs'

export const live = process.env.LIVE === '1'

export const LABELS = {
  siteUrl: 'website address', companyName: 'registered company name', companyNumber: 'company number', registeredOffice: 'registered office', icoNumber: 'ICO registration number',
  phone: 'phone number', email: 'email address', openingHours: 'opening hours', regulatoryEmail: 'regulatory contact email', formEndpoint: 'quote form destination',
  companyStory: 'why the company was set up', ukTeam: 'UK team', labProfile: 'laboratory profile and location', labEquipment: 'equipment, digital workflow and team',
  qualityChecks: 'checks at each stage', retentionPeriod: 'how long data is kept', transferSafeguard: 'safeguard for transfers to Pakistan',
  patientDataNotice: 'how patient data is handled', paymentTerms: 'prices and payment terms', deliveryTerms: 'delivery terms', remakePolicy: 'remakes and returns policy',
  liabilityTerms: 'liability terms', turnaround: 'turnaround time', mhraRegistration: 'MHRA registration status', labCertifications: 'laboratory certificates held',
}

export const visibleProducts = (cfg, isLive) => isLive ? cfg.products.filter(p => p.confirmed) : cfg.products

export function missing(cfg) {
  const products = visibleProducts(cfg, true)
  return [
    ...Object.keys(cfg.facts).filter(k => cfg.facts[k] == null).map(k => LABELS[k]),
    ...Object.keys(cfg.signOff).filter(k => !cfg.signOff[k]).map(k => `sign-off: ${k}`),
    ...Object.keys(cfg.photos).filter(k => !cfg.photos[k].cleared).map(k => `photo rights: ${k}`),
    ...products.filter(p => !p.materials).map(p => `materials: ${p.name}`),
    ...(products.length < 3 ? [`at least 3 confirmed product families (now ${products.length})`] : []),
  ]
}

export const products = visibleProducts(config, live)
export const { facts, optional, photos } = config
export const siteUrl = facts.siteUrl?.replace(/\/$/, '')

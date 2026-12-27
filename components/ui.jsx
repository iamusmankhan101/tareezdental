import Link from 'next/link'
import { LABELS, facts, live, optional, photos, products } from '../lib/site.mjs'
import Icon from './Icon'
import QuoteForm from './QuoteForm'

export const Tbc = ({ children }) => <mark className="tbc">To be confirmed<span>: {children}</span></mark>

// A confirmed value, or a highlighted gap. Live builds cannot start while a fact is missing.
export const Fact = ({ k }) => facts[k] ?? <Tbc>{LABELS[k]}</Tbc>

// Optional details simply disappear from the live site until confirmed.
export const hasOptional = k => optional[k] != null || !live
export const Optional = ({ k }) => hasOptional(k) ? <p>{optional[k] ?? <Tbc>{LABELS[k]}</Tbc>}</p> : null

export const Phone = () => facts.phone ? <a href={`tel:${facts.phone.replace(/[^+\d]/g, '')}`}>{facts.phone}</a> : <Fact k="phone" />
export const Email = ({ k = 'email' }) => facts[k] ? <a href={`mailto:${facts[k]}`}>{facts[k].split('@')[0]}<wbr />@{facts[k].split('@')[1]}</a> : <Fact k={k} />

export const QuoteLink = ({ className = 'btn', product }) => <Link className={className} href={product ? `/contact/?product=${product}` : '/contact/'}>Request a Quote</Link>

export function Photo({ k, className = '' }) {
  const { file, w, h, alt } = photos[k]
  return (
    <figure className={`photo ${k} ${className}`}>
      <img src={`/${file}`} width={w} height={h} alt={alt} />
    </figure>
  )
}

// Two-tone heading: sans first line, italic serif second line
const Title = ({ as: H = 'h2', title, em }) => <H><span>{title}</span>{em && <> <em>{em}</em></>}</H>

export const PageHead = ({ eyebrow, title, em, photo, children }) => (
  <div className={photo ? 'page-head' : 'page-head plain'}>
    {photo && <Photo k={photo} className="cover" />}
    <div className="wrap">{eyebrow && <p className="pill">{eyebrow}</p>}<Title as="h1" title={title} em={em} /><p className="lead">{children}</p></div>
  </div>
)

export const SectionHead = ({ eyebrow, title, em, center, action, children }) => (
  <div className={center ? 'section-head center' : 'section-head'}>
    <div>{eyebrow && <p className="pill">{eyebrow}</p>}<Title title={title} em={em} />{children && <p className="lead">{children}</p>}</div>
    {action}
  </div>
)

export const Rows = ({ children }) => <div className="wrap rows">{children}</div>
export const Row = ({ title, children }) => <section><h2>{title}</h2><div>{children}</div></section>

const number = i => String(i + 1).padStart(2, '0')

// Pictures live in public/products, named by slug. alt stays empty where the product name sits beside it.
export const ProductArt = ({ slug, alt = '', loading = 'lazy' }) => <span className="art"><img src={`/products/${slug}.jpg`} alt={alt} loading={loading} /></span>

export const ProductRail = () => (
  <ul className="rail">
    {products.map(p => (
      <li key={p.slug}><Link href={`/products/${p.slug}/`}>
        <h3>{p.name}</h3><p>{p.short}</p><span className="more">View details</span>
        <ProductArt slug={p.slug} />
      </Link></li>
    ))}
  </ul>
)

export const ProductRows = () => (
  <ol className="product-rows">
    {products.map((p, i) => (
      <li key={p.slug}>
        <ProductArt slug={p.slug} />
        <div>
          <p className="num" aria-hidden="true">{number(i)}</p>
          <h2>{p.name}</h2><p>{p.what}</p>
          <h3>What to send</h3>
          <ul className="ticks">{p.send.map(s => <li key={s}>{s}</li>)}</ul>
          <p className="actions"><QuoteLink product={p.slug} /><Link className="btn line" href={`/products/${p.slug}/`}>View {p.name.toLowerCase()}</Link></p>
        </div>
      </li>
    ))}
  </ol>
)

// Icon, title, short line for Home, full explanation for the How It Works page
const STEPS = [
  ['prescription', 'Send prescription', 'With your scan or impression.', 'Send your written prescription with a digital scan or a physical impression. The full list of what to send is below.'],
  ['check', 'We confirm the case', 'And the timeline.', 'We go through what you have sent, ask about anything that is unclear, and confirm the timeline before work starts.'],
  ['tooth', 'Lab designs and makes', 'Custom-made for your patient.', 'Our partner laboratory in Pakistan designs the device from your prescription and makes it for that one patient.'],
  ['trace', 'Quality check', 'With documents.', 'The finished device is checked against your prescription, and its documents are prepared so the case can be traced.'],
  ['truck', 'Delivered to you', 'Plus UK support.', 'We import the work and deliver it to your practice. If you have a question or a problem afterwards, you contact us in the UK.'],
]
export const Steps = ({ detailed }) => (
  <ol className="steps">
    {STEPS.map(([icon, title, short, full], i) => (
      <li key={title}>
        <div className="top"><span className="num">Step {i + 1}</span><span className="disc"><Icon name={icon} /></span></div>
        <h3>{title}</h3><p>{detailed ? full : short}{i === 0 && <strong> The only step you take.</strong>}</p>
      </li>
    ))}
  </ol>
)

const Faq = ({ q, open, children }) => <details name="faq" open={open}><summary>{q}</summary><div>{children}</div></details>
// `as` is h1 on the FAQs page and h2 on Home
export const Faqs = ({ as: H = 'h2' }) => (
  <section className="band faq">
    <svg className="loop" viewBox="0 0 400 640" aria-hidden="true"><path d="M8 0C20 45 50 75 85 74C140 74 170 45 165 10C160-30 60-30 57 20C55 60 90 90 130 100C200 115 240 120 260 165C290 230 270 300 215 307C170 312 165 240 210 195C260 145 330 125 375 165C410 200 405 260 375 300C300 400 232 450 232 530C232 590 240 610 258 640" /></svg>
    <div className="wrap"><H className="faq-title">FAQs</H><div className="faqs">
    <Faq open q="Are your products custom-made for each patient?"><p>Yes. Each device is made to a dentist’s written prescription for one named patient.</p></Faq>
    <Faq q="Where are the devices manufactured?">
      <p>In Pakistan, by our partner laboratory. Tareez is based in the UK and is the importer.</p>
      <p><Link href="/laboratory/">Read about the laboratory</Link></p>
    </Faq>
    <Faq q="What does the UK Responsible Person do?">
      <p>A manufacturer based outside the UK appoints a UK Responsible Person to act for it on regulatory matters. That includes device registration, keeping documents available for the regulator, and passing on complaints and incident reports.</p>
      <p><Link href="/quality/">Read about quality and compliance</Link></p>
    </Faq>
    <Faq q="How long does an order take?"><p>We confirm the timeline for each case before work starts.</p><Optional k="turnaround" /></Faq>
    <Faq q="What happens if there is a problem with a case?">
      <p>Contact us in the UK. We record the problem, look into it with the laboratory and tell you what happens next. If a patient may be at risk, call us straight away.</p>
      <p>Phone: <Phone /></p>
    </Faq>
    <Faq q="What materials do you offer?">
      <p>Materials depend on the product. Each product page lists what is available, and you name the material on your prescription.</p>
      <p><Link href="/products/">View products</Link></p>
    </Faq>
    </div></div>
  </section>
)

export const ContactList = () => (
  <ul className="contact-list">
    {[['pin', 'Registered address', <Fact key="r" k="registeredOffice" />], ['phone', 'Phone', <Phone key="p" />], ['clock', 'Opening hours', <Fact key="h" k="openingHours" />], ['mail', 'Email', <Email key="e" />]].map(([icon, label, value]) => (
      <li key={label}><span className="disc"><Icon name={icon} /></span><div><span>{label}</span><strong>{value}</strong></div></li>
    ))}
  </ul>
)

export const Cta = () => (
  <section className="band tint"><div className="wrap">
    <SectionHead center title="Ready to" em="work with us?" action={<QuoteLink />}>Tell us what you need and we will reply with a quote.</SectionHead>
  </div></section>
)

// Passes the client form only what it needs, so unconfirmed products never reach the live bundle
export const Quote = ({ short }) => <QuoteForm short={short} endpoint={facts.formEndpoint} products={products.map(({ slug, name }) => ({ slug, name }))} />

import Link from 'next/link'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import { ContactList, Faqs, ProductRail, Quote, QuoteLink, SectionHead, Steps } from '../components/ui'

// Wording from the brief. "Quality checks" still needs the laboratory's confirmation (qualityChecks blocks launch until then).
const WHY = [
  ['prescription', 'Made to your prescription', 'You set the shade, material and design. The laboratory follows your instructions.'],
  ['check', 'Quality-controlled production', 'Finished work is checked against what you asked for.'],
  ['support', 'UK-based responsibility and support', 'Questions or problems? You speak to us in the UK.'],
  ['trace', 'Clear, traceable documentation', 'Clear case records for product traceability.'],
  ['truck', 'A simple ordering process', 'Send your prescription and scan or impression. We confirm the case and timeline, and the finished work is delivered to your practice.'],
]

export default function Home() {
  return <>
    <Hero />

    <section className="band tint"><div className="wrap">
      <SectionHead title="Why choose" em="Tareez?" />
      <ul className="cards">
        {WHY.map(([icon, title, text]) => <li key={icon}><span className="chip"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></li>)}
        <li className="solid"><h3>Have a case in mind?</h3><p>Tell us what you need and we will reply with a quote.</p><QuoteLink className="btn light" /></li>
      </ul>
    </div></section>

    <section className="band"><div className="wrap">
      <SectionHead title="Our" em="products" action={<Link className="btn line" href="/products/">View all products</Link>}>Choose a product to see what it is for and what to send us.</SectionHead>
      <ProductRail />
    </div></section>

    <section className="band tint"><div className="wrap">
      <SectionHead center title="How it works" em="Five steps from prescription to delivery" />
      <Steps />
    </div></section>

    <section className="band dark"><div className="wrap">
      <SectionHead title="UK Responsible Person" em="and importer" action={<Link className="btn light" href="/quality/">Quality and Compliance</Link>}>Tareez is the UK Responsible Person and importer for the devices we supply. If you or a regulator has a question, you deal with us.</SectionHead>
    </div></section>

    <Faqs />

    <section className="band tint"><div className="wrap ask">
      <div><SectionHead title="Ready to" em="work with us?">Tell us what you need and we will reply with a quote. For attachments, use the <Link href="/contact/">full quote form</Link>.</SectionHead><ContactList /></div>
      <Quote short />
    </div></section>
  </>
}

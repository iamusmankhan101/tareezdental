import Link from 'next/link'
import Icon from '../components/Icon'
import { ContactList, Faqs, Photo, ProductRail, Quote, QuoteLink, SectionHead, Steps } from '../components/ui'

// Wording from the brief. "Quality checks" still needs the laboratory's confirmation (qualityChecks blocks launch until then).
const WHY = [
  ['prescription', 'Made to your prescription', 'Every restoration is custom-made for your patient, based on your written prescription.'],
  ['check', 'Quality-controlled production', 'Each case goes through quality checks before it reaches you.'],
  ['support', 'UK-based responsibility and support', 'Tareez is a UK company. We act as the UK Responsible Person and importer, and we handle your questions, complaints and any recalls.'],
  ['trace', 'Clear, traceable documentation', 'Every case comes with its records, so you know what was made and how.'],
  ['truck', 'A simple ordering process', 'Send your prescription and scan or impression. We confirm the case and timeline, and the finished work is delivered to your practice.'],
]

export default function Home() {
  return <>
    <section className="hero">
      <Photo k="lab" className="cover" />
      <div className="wrap">
        <p className="pill">For UK dental practices</p>
        <h1><span>Made to your prescription.</span> <em>Answered for in the UK.</em></h1>
        <p className="lead">Tareez supplies custom-made dental prosthetics. A partner laboratory in Pakistan makes each one, and we act as UK Responsible Person and importer.</p>
        <p className="actions"><QuoteLink /><Link className="btn light" href="/products/">View Products</Link></p>
      </div>
    </section>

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

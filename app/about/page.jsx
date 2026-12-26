import Link from 'next/link'
import Icon from '../../components/Icon'
import { Cta, Fact, PageHead, Row, Rows, SectionHead } from '../../components/ui'

export const metadata = { title: 'About us', description: 'Who Tareez is, what we value and how we work with our partner laboratory.' }

const VALUES = [
  ['check', 'Quality', 'Work is made to your prescription and checked before it reaches you.'],
  ['trace', 'Transparency', 'We say where devices are made and who is responsible for them.'],
  ['support', 'Patient safety', 'We act on complaints and incidents, and tell you what we find.'],
  ['clock', 'Reliability', 'We agree a timeline for each case and keep you informed.'],
]

export default function About() {
  return <>
    <PageHead title="About Us" photo="dentures">We are a UK company supplying dental practices with custom-made prosthetics from a partner laboratory in Pakistan.</PageHead>
    <Rows><Row title="Our story"><p className="lead"><Fact k="companyStory" /></p></Row></Rows>

    <section className="band tint"><div className="wrap">
      <SectionHead title="Our mission" em="and values">To give UK dentists custom-made work they can rely on, with clear records and a UK company that answers for it.</SectionHead>
      <ul className="cards four">
        {VALUES.map(([icon, title, text]) => <li key={title}><span className="chip"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
    </div></section>

    <section className="band"><div className="wrap">
      <SectionHead title="The UK team" em="and our partner laboratory">Two teams work on every case. You deal with the one in the UK.</SectionHead>
      <ul className="cards two">
        <li><h3>In the UK: Tareez</h3><p><Fact k="ukTeam" /></p>
          <ul className="ticks"><li>Quotes, orders and timelines</li><li>Importing and delivery</li><li>UK Responsible Person duties</li><li>Questions, complaints and recalls</li></ul></li>
        <li><h3>In Pakistan: our partner laboratory</h3><p>The laboratory is the manufacturer. Its technicians work from your written prescription.</p>
          <ul className="ticks"><li>Designs each device</li><li>Makes it for your patient</li><li>Checks it against the prescription</li><li>Prepares its documents</li></ul>
          <p><Link href="/laboratory/">See how the laboratory works</Link></p></li>
      </ul>
    </div></section>

    <Rows><Row title="Company details">
      <dl className="defs">
        <dt>Registered name</dt><dd><Fact k="companyName" /></dd>
        <dt>Company number</dt><dd><Fact k="companyNumber" /></dd>
        <dt>Registered address</dt><dd><Fact k="registeredOffice" /></dd>
      </dl>
    </Row></Rows>
    <Cta />
  </>
}

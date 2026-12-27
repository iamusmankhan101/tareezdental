import { Cta, Fact, Optional, PageHead, Row, Rows, Steps } from '../../components/ui'

export const metadata = { title: 'How it works', description: 'Five steps from your prescription to delivery at your practice.' }

export default function HowItWorks() {
  return <>
    <PageHead title="How It Works" photo="lab">You take the first step. We handle the rest and keep you informed.</PageHead>
    <section className="band"><div className="wrap"><Steps detailed /></div></section>
    <Rows>
      <Row title="What to send">
        <ul>
          <li>Your written prescription</li>
          <li>A digital scan or a physical impression</li>
          <li>Shade, material and design instructions</li>
          <li>The date you need the case</li>
        </ul>
        <p>We will tell you how to send patient information securely. Please do not use the website form for it.</p>
      </Row>
      <Row title="Turnaround time"><p>We confirm the timeline for each case before work starts.</p><Optional k="turnaround" /></Row>
      <Row title="Shipping"><p><Fact k="deliveryTerms" /></p></Row>
      <Row title="Remakes and returns policy"><p><Fact k="remakePolicy" /></p></Row>
      <Row title="Payment terms"><p><Fact k="paymentTerms" /></p></Row>
    </Rows>
    <Cta />
  </>
}

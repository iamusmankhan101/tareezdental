import Link from 'next/link'
import { Fact, PageHead, Row, Rows } from '../../components/ui'

export const metadata = { title: 'Terms of Supply', description: 'The terms on which Tareez supplies custom-made dental devices.' }

export default function Terms() {
  return <>
    <PageHead title="Terms of Supply">These terms apply to orders placed by dental practices.</PageHead>
    <Rows>
      <Row title="How ordering works">
        <p>You send a written prescription. We send a quote. An order is made when you accept the quote and we confirm the case in writing.</p>
        <p>You are responsible for the prescription, and for checking the device before you fit it.</p>
      </Row>
      <Row title="Prices and payment terms"><p><Fact k="paymentTerms" /></p></Row>
      <Row title="Delivery and turnaround"><p><Fact k="deliveryTerms" /></p></Row>
      <Row title="Remakes, returns and complaints"><p>Each device is made for one patient, so it cannot be resold or used for another.</p><p><Fact k="remakePolicy" /></p></Row>
      <Row title="Liability"><p><Fact k="liabilityTerms" /></p></Row>
      <Row title="Complaints, incidents and recalls">
        <p>Tell us promptly about any complaint or incident involving a device, and follow any recall instructions we send. We act on these as UK Responsible Person.</p>
        <p><Link href="/quality/">Read the full procedure</Link></p>
      </Row>
      <Row title="Governing law"><p>These terms are governed by the law of England and Wales, and its courts have jurisdiction.</p></Row>
    </Rows>
  </>
}

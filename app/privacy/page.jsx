import { Email, Fact, PageHead, Row, Rows } from '../../components/ui'

export const metadata = { title: 'Privacy Policy', description: 'How Tareez uses and protects personal data.' }

export default function Privacy() {
  return <>
    <PageHead title="Privacy Policy">How we use the details you give us, under the UK GDPR and the Data Protection Act 2018.</PageHead>
    <Rows>
      <Row title="Who we are">
        <p><Fact k="companyName" />, company number <Fact k="companyNumber" />, is the controller of the personal data described here.</p>
        <p>Registered office: <Fact k="registeredOffice" /></p>
        <p>Email: <Email /></p>
        <p>Information Commissioner’s Office (ICO) registration number: <Fact k="icoNumber" /></p>
      </Row>
      <Row title="Data we collect"><p>When you contact us or request a quote: your name, email address, phone number, practice name, message and any file you attach.</p></Row>
      <Row title="Why we use it">
        <ul>
          <li>To answer your enquiry and give you a quote</li>
          <li>To process orders and provide support</li>
          <li>To meet our legal duties as importer and UK Responsible Person</li>
        </ul>
        <p>We rely on steps taken before or under a contract, our legal obligations, and our legitimate interest in answering business enquiries.</p>
      </Row>
      <Row title="Who receives it"><p>Our partner laboratory in Pakistan, couriers, and companies that provide our IT services. Each receives only what it needs.</p><p>Quote requests sent from this website are delivered to us by FormSubmit, which keeps a copy for 30 days. Google provides our email.</p></Row>
      <Row title="Transfers outside the UK"><p>Our laboratory is in Pakistan, so some data leaves the UK.</p><p><Fact k="transferSafeguard" /></p></Row>
      <Row title="How long we keep it"><p><Fact k="retentionPeriod" /></p></Row>
      <Row title="Your rights">
        <p>You can ask to see, correct or delete your data, to restrict or object to its use, or to receive a copy of it. Email us to do so.</p>
        <p>You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>.</p>
      </Row>
      <Row title="Patient information">
        <p>Scans and prescriptions are health data and need extra protection. We handle them separately from website enquiries.</p>
        <p><Fact k="patientDataNotice" /></p>
      </Row>
    </Rows>
  </>
}

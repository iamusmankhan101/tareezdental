import { Cta, Email, Optional, PageHead, Phone, Row, Rows } from '../../components/ui'

export const metadata = { title: 'Quality and compliance', description: 'Our role as UK Responsible Person and importer, and how we handle complaints, incidents and recalls.' }

export default function Quality() {
  return <>
    <PageHead title="Quality and Compliance" photo="dentures">Who is responsible for the devices we supply, and what we do if something goes wrong.</PageHead>
    <Rows>
      <Row title="Our role as UK Responsible Person and importer">
        <p>The laboratory is the manufacturer. Because it is outside the UK, Tareez acts as its UK Responsible Person. We are also the importer.</p>
        <ul>
          <li>We are the UK contact for the regulator, the Medicines and Healthcare products Regulatory Agency (MHRA).</li>
          <li>We keep the required device documents available for inspection.</li>
          <li>We pass complaints and incident reports to the manufacturer, and work with it on any corrective action.</li>
        </ul>
      </Row>
      <Row title="Custom-made devices"><p>A custom-made device is made to a dentist’s written prescription, for the sole use of one named patient. The prescription sets out the design, and the finished device should not be used for anyone else.</p></Row>
      <Row title="Registration and traceability">
        <p>Each case is linked to its prescription and its manufacturing records.</p>
        <Optional k="mhraRegistration" />
        <p>Registration with the MHRA is a legal requirement. It does not mean that the MHRA has approved or endorsed a device.</p>
      </Row>
      <Row title="Complaints, incident reporting and recall procedure">
        <p>Vigilance means recording, assessing and, where required, reporting incidents that involve a device.</p>
        <ol>
          <li>Tell us what happened, with the case reference. Keep the device if you can.</li>
          <li>We record the complaint and assess any risk to patients.</li>
          <li>We look into it with the laboratory.</li>
          <li>Where the law requires it, the incident is reported to the MHRA.</li>
          <li>We tell you the outcome.</li>
        </ol>
        <p>If a device needs to be recalled or corrected, we use the case records to find the practices affected and contact them with clear instructions.</p>
      </Row>
      <Row title="Post-market surveillance"><p>After delivery, we collect and review feedback, complaints and remakes with the laboratory, so that problems are spotted and corrected.</p></Row>
      <Row title="Contact point for regulatory queries"><p>Email: <Email k="regulatoryEmail" /></p><p>Phone: <Phone /></p></Row>
    </Rows>
    <Cta />
  </>
}

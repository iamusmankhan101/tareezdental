import { Cta, Fact, Optional, PageHead, Row, Rows, hasOptional } from '../../components/ui'

export const metadata = { title: 'Our laboratory', description: 'How our partner laboratory in Pakistan makes and checks each device.' }

export default function Laboratory() {
  return <>
    <PageHead title="Our Laboratory" photo="dentures">Every device we supply is made by our partner laboratory in Pakistan.</PageHead>
    <Rows>
      <Row title="Laboratory profile and location"><p><Fact k="labProfile" /></p></Row>
      <Row title="Equipment, digital workflow and team"><p><Fact k="labEquipment" /></p></Row>
      <Row title="Manufacturing process">
        <ol>
          <li>The laboratory receives your prescription with the scan or impression.</li>
          <li>Technicians design the device to your instructions.</li>
          <li>It is made in the material you prescribed.</li>
          <li>It is finished, checked against the prescription and packed with its documents.</li>
        </ol>
      </Row>
      <Row title="Quality control checks at each stage"><p><Fact k="qualityChecks" /></p></Row>
      {hasOptional('labCertifications') && <Row title="Certifications"><Optional k="labCertifications" /></Row>}
    </Rows>
    <Cta />
  </>
}

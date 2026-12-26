import { ContactList, PageHead, Quote, SectionHead } from '../../components/ui'

export const metadata = { title: 'Contact and request a quote', description: 'Request a quote or contact Tareez.' }

export default function Contact() {
  return <>
    <PageHead title="Contact and Request a Quote" photo="dentures">We will reply with a quote or any questions.</PageHead>
    <section className="band"><div className="wrap ask">
      <div><SectionHead title="Contact us" /><ContactList /></div>
      <Quote />
    </div></section>
  </>
}

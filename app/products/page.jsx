import { Cta, PageHead, ProductRows } from '../../components/ui'

export const metadata = { title: 'Products', description: 'Custom-made dental prosthetics and appliances for UK dental practices.' }

export default function Products() {
  return <>
    <PageHead title="Products" photo="dentures">Each page explains what the device is for, the materials available and what to send us.</PageHead>
    <section className="band"><div className="wrap"><ProductRows /></div></section>
    <Cta />
  </>
}

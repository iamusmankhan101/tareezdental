import Link from 'next/link'
import { Cta, ProductArt, QuoteLink, Row, Rows, Tbc } from '../../../components/ui'
import { products } from '../../../lib/site.mjs'

export const dynamicParams = false
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))
const find = async params => { const { slug } = await params; return products.find(p => p.slug === slug) }

export async function generateMetadata({ params }) {
  const { name, short } = await find(params)
  return { title: name, description: `${name} for UK dental practices. ${short}` }
}

export default async function Product({ params }) {
  const p = await find(params)
  return <>
    <div className="page-head plain"><div className="wrap product-head">
      <div>
        <Link className="back" href="/products/">All products</Link>
        <h1>{p.name}</h1>
        <p className="lead">{p.short}</p>
        <p className="actions"><QuoteLink product={p.slug} /></p>
      </div>
      <ProductArt slug={p.slug} alt={`Example: ${p.name.toLowerCase()}`} loading="eager" />
    </div></div>
    {!p.confirmed && <div className="wrap"><p className="note">Draft page. This family still needs laboratory confirmation and its own regulatory assessment, so it is left out of the live site.</p></div>}
    <Rows>
      <Row title="What it is"><p>{p.what}</p></Row>
      <Row title="Intended purpose"><p>{p.purpose}</p></Row>
      <Row title="Materials available"><p>{p.materials ?? <Tbc>materials (for example {p.examples})</Tbc>}</p></Row>
      <Row title="What to send"><ul>{p.send.map(s => <li key={s}>{s}</li>)}</ul></Row>
      <Row title="Typical process">
        <ol>
          <li>Request a quote and send your written prescription with the items above.</li>
          <li>We confirm your case and timeline.</li>
          <li>The laboratory makes and checks the device.</li>
          <li>It is delivered to your practice with its documents.</li>
        </ol>
        <p><Link href="/how-it-works/">See the five steps</Link></p>
        <p className="actions"><QuoteLink product={p.slug} /></p>
      </Row>
    </Rows>
    <Cta />
  </>
}

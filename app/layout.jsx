import Link from 'next/link'
import Floating, { CookieSettings } from '../components/Floating'
import Header from '../components/Header'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { ContactList, Email, Fact, Phone, QuoteLink } from '../components/ui'
import { live, siteUrl } from '../lib/site.mjs'
import './globals.css'

export const metadata = {
  title: { default: 'Tareez | Custom-made dental prosthetics for UK practices', template: '%s | Tareez' },
  description: 'Tareez supplies UK dental practices with custom-made dental prosthetics, and acts as UK Responsible Person and importer.',
  ...(live ? { metadataBase: new URL(siteUrl), alternates: { canonical: './' } } : { robots: { index: false } }),
}
export const viewport = { themeColor: '#0B2545' }

export default function Layout({ children }) {
  return (
    <html lang="en-GB"><body>
      <noscript><style>{'nav:not(.open){display:flex!important}'}</style></noscript>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar"><div className="wrap">
        <p>UK Responsible Person and importer</p>
        <ul>
          {!live && <li className="draft">Draft preview</li>}
          <li><Link href="/faqs/">FAQs</Link></li>
        </ul>
      </div></div>
      <Header mark={<Icon name="tooth" />} />
      <div className="info"><div className="wrap"><ContactList /></div></div>
      <main id="main">{children}</main>
      <footer><div className="wrap">
        <div className="foot-top">
          <div><p className="logo"><span><Icon name="tooth" /></span>Tareez</p><p>Custom-made dental prosthetics for UK practices. UK Responsible Person and importer.</p><QuoteLink /></div>
          <div><p className="foot-title">Start with <em>your prescription.</em></p>
            <ul className="contact-list">
              <li><span className="disc"><Icon name="phone" /></span><div><span>Call us</span><strong><Phone /></strong></div></li>
              <li><span className="disc"><Icon name="mail" /></span><div><span>Email us</span><strong><Email /></strong></div></li>
            </ul>
          </div>
        </div>
        <div className="foot">
          <div><h2>Main</h2><Link href="/">Home</Link><Link href="/products/">Products</Link><Link href="/how-it-works/">How It Works</Link><Link href="/contact/">Contact</Link></div>
          <div><h2>Company</h2><Link href="/about/">About</Link><Link href="/laboratory/">Our Laboratory</Link><Link href="/quality/">Quality &amp; Compliance</Link><Link href="/faqs/">FAQs</Link></div>
          <div><h2>Legal</h2><Link href="/privacy/">Privacy Policy</Link><Link href="/cookies/">Cookie Policy</Link><Link href="/terms/">Terms of Supply</Link><CookieSettings /></div>
          <div><h2>Registered office</h2><p><Fact k="registeredOffice" /></p></div>
        </div>
        <p className="legal"><Fact k="companyName" /> Company number: <Fact k="companyNumber" /></p>
      </div></footer>
      <Floating />
      <Reveal />
    </body></html>
  )
}

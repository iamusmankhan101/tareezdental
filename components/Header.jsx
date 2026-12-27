'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const NAV = [['/', 'Home'], ['/products/', 'Products'], ['/laboratory/', 'Our Laboratory'], ['/quality/', 'Quality & Compliance'], ['/how-it-works/', 'How It Works'], ['/about/', 'About'], ['/contact/', 'Contact']]

// The logo mark comes in as a prop: importing Icon here would ship every icon to the browser
export default function Header({ mark }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const isHere = href => href === '/' ? path === '/' : path.startsWith(href.slice(0, -1))
  return (
    <header onKeyDown={e => e.key === 'Escape' && setOpen(false)}><div className="wrap">
      <Link className="logo" href="/" aria-label="Tareez Dental Solutions Ltd home"><span>{mark}</span><b>Tareez<small>Dental Solutions Ltd</small></b></Link>
      <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : undefined}>
        {NAV.map(([href, label]) => <Link key={href} href={href} aria-current={isHere(href) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <Link className="btn" href="/contact/">Request a Quote</Link>
    </div></header>
  )
}

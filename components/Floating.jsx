'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const KEY = 'cookie-choice'
const OPEN = 'open-cookie-settings'

export const CookieSettings = ({ className }) => <button className={className} type="button" onClick={() => dispatchEvent(new Event(OPEN))}>Cookie settings</button>

// Cookie banner and the phone-only sticky button share a corner, so only one shows at a time.
// Load any future analytics only when the stored choice is 'accept'.
export default function Floating() {
  const path = usePathname()
  const [asking, setAsking] = useState(false)
  const [formInView, setFormInView] = useState(false)
  const reject = useRef(null)

  useEffect(() => {
    let stored = null
    try { stored = localStorage.getItem(KEY) } catch {}
    setAsking(!stored)
    const reopen = () => { setAsking(true); setTimeout(() => reject.current?.focus()) }
    addEventListener(OPEN, reopen)
    return () => removeEventListener(OPEN, reopen)
  }, [])

  useEffect(() => {
    setFormInView(false)
    const form = document.querySelector('form.quote')
    if (!form) return
    const seen = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting))
    seen.observe(form)
    return () => seen.disconnect()
  }, [path])

  const choose = value => {
    try { localStorage.setItem(KEY, value) } catch {}
    setAsking(false)
  }

  if (asking) return (
    <section className="cookies" aria-label="Cookie choice">
      <p>Optional cookies help us see how the site is used. They stay off unless you accept. <Link href="/cookies/">Cookie Policy</Link></p>
      <div>
        <button ref={reject} className="btn line" type="button" onClick={() => choose('reject')}>Reject</button>
        <button className="btn line" type="button" onClick={() => choose('accept')}>Accept</button>
      </div>
    </section>
  )
  if (formInView || path.startsWith('/contact')) return null
  return <Link className="btn sticky" href="/contact/">Request a Quote</Link>
}

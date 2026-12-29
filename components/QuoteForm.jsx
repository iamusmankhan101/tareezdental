'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const MESSAGES = {
  name: 'Enter your name.',
  practice: 'Enter your practice name.',
  email: 'Enter a valid email address, such as name@practice.co.uk.',
  phone: 'Enter your phone number.',
  product: 'Choose a product.',
  message: 'Tell us what you need.',
  consent: 'Tick the box so that we can reply.',
}
const problem = el => el.validity.valid ? '' : MESSAGES[el.name]

export default function QuoteForm({ short = false, endpoint, products }) {
  const form = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ text: '' })

  // Product pages link here with ?product=slug
  useEffect(() => {
    const wanted = products.find(p => p.slug === new URLSearchParams(location.search).get('product'))
    if (wanted) form.current.elements.product.value = wanted.name
  }, [products])

  const recheck = e => {
    const el = e.target
    if (errors[el.name]) setErrors(old => ({ ...old, [el.name]: problem(el) }))
  }

  function submit(e) {
    e.preventDefault()
    const fields = [...form.current.elements].filter(el => el.name)
    const found = Object.fromEntries(fields.map(el => [el.name, problem(el)]))
    setErrors(found)
    setStatus({ text: '' })
    const firstBad = fields.find(el => found[el.name])
    if (firstBad) return firstBad.focus()
    if (!endpoint) return setStatus({ text: 'This form is not connected yet, so nothing was sent.', kind: 'bad' })

    const { name, practice, email, phone, product, message } = Object.fromEntries(new FormData(form.current))
    const text = ['Quote request from the Tareez website', '', `Name: ${name}`, `Practice: ${practice}`, `Email: ${email}`, `Phone: ${phone || '-'}`, `Product: ${product}`, '', message].join('\n').trim()
    const href = `${endpoint}?text=${encodeURIComponent(text)}`
    window.open(href, '_blank', 'noopener')
    setStatus({ text: 'WhatsApp should open with your request. Press send there to finish. If it does not open, ', href })
  }

  const attrs = (name, hint) => ({
    id: name, name, 'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [hint && `${name}-hint`, errors[name] && `${name}-err`].filter(Boolean).join(' ') || undefined,
  })
  const error = name => errors[name] && <p className="err" id={`${name}-err`}>{errors[name]}</p>
  const input = (name, label, props) => <div className="field"><label htmlFor={name}>{label}</label><input {...attrs(name)} {...props} />{error(name)}</div>

  return (
    <form className="quote" ref={form} method="post" noValidate onSubmit={submit} onChange={recheck}>
      <h3>Send us the details</h3>
      {!endpoint && <p className="note">To be confirmed: quote form destination. This form cannot send yet.</p>}
      <div className="pair">
        {input('name', 'Your name', { type: 'text', required: true, autoComplete: 'name' })}
        {input('practice', 'Practice', { type: 'text', required: true, autoComplete: 'organization' })}
      </div>
      <div className="pair">
        {input('email', 'Email', { type: 'email', required: true, autoComplete: 'email' })}
        {input('phone', short ? 'Phone (optional)' : 'Phone', { type: 'tel', required: !short, autoComplete: 'tel' })}
      </div>
      <div className="field">
        <label htmlFor="product">Product interest</label>
        <select {...attrs('product')} required defaultValue="">
          <option value="">Choose a product</option>
          {products.map(p => <option key={p.slug}>{p.name}</option>)}
          <option>Several products, or not sure</option>
        </select>
        {error('product')}
      </div>
      <div className="field">
        <label htmlFor="message">{short ? 'Message (optional)' : 'Message'}</label>
        <textarea {...attrs('message', true)} rows={short ? 3 : 5} required={!short} maxLength={1000} />
        <p className="hint" id="message-hint">Please do not include patient names or other patient details.</p>
        {error('message')}
      </div>
      <p className="hint">The button opens WhatsApp with these details filled in. You can add files there, but not patient scans or prescriptions.</p>
      <div className="field consent">
        <input {...attrs('consent')} type="checkbox" value="yes" required />
        <label htmlFor="consent">I agree that Tareez may use these details to answer my enquiry, as set out in the <Link href="/privacy/">Privacy Policy</Link>.</label>
        {error('consent')}
      </div>
      <button className="btn" type="submit">Request a Quote on WhatsApp</button>
      <p className={status.kind ? `status ${status.kind}` : 'status'} role="status">{status.text}{status.href && <><a href={status.href} target="_blank" rel="noopener">open WhatsApp here</a>.</>}</p>
    </form>
  )
}

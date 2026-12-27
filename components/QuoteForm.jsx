'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const MAX_FILE = 10 * 1024 * 1024
const MESSAGES = {
  name: 'Enter your name.',
  practice: 'Enter your practice name.',
  email: 'Enter a valid email address, such as name@practice.co.uk.',
  phone: 'Enter your phone number.',
  product: 'Choose a product.',
  message: 'Tell us what you need.',
  consent: 'Tick the box so that we can reply.',
}
const problem = el => {
  if (el.type === 'file') return el.files[0]?.size > MAX_FILE ? 'This file is over 10 MB. Choose a smaller one.' : ''
  return el.validity.valid ? '' : MESSAGES[el.name]
}

export default function QuoteForm({ short = false, endpoint, products }) {
  const form = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ text: '', kind: '' })
  const [sending, setSending] = useState(false)

  // Product pages link here with ?product=slug
  useEffect(() => {
    const wanted = products.find(p => p.slug === new URLSearchParams(location.search).get('product'))
    if (wanted) form.current.elements.product.value = wanted.name
  }, [products])

  const recheck = e => {
    const el = e.target
    if (errors[el.name] || el.type === 'file') setErrors(old => ({ ...old, [el.name]: problem(el) }))
  }

  async function submit(e) {
    e.preventDefault()
    const fields = [...form.current.elements].filter(el => el.name)
    const found = Object.fromEntries(fields.map(el => [el.name, problem(el)]))
    setErrors(found)
    setStatus({ text: '', kind: '' })
    const firstBad = fields.find(el => found[el.name])
    if (firstBad) return firstBad.focus()
    if (!endpoint) return setStatus({ text: 'This form is not connected yet, so nothing was sent.', kind: 'bad' })

    setSending(true)
    try {
      const r = await fetch(endpoint, { method: 'POST', body: new FormData(form.current), headers: { Accept: 'application/json' } })
      // FormSubmit can answer 200 with success "false", e.g. before the address is confirmed
      if (!r.ok || String((await r.json()).success) !== 'true') throw new Error(r.status)
      form.current.reset()
      setStatus({ text: 'Thank you. Your request has been sent.', kind: 'good' })
    } catch {
      setStatus({ text: 'Your request was not sent. Please try again, or contact us by phone or email.', kind: 'bad' })
    }
    setSending(false)
  }

  const attrs = (name, hint) => ({
    id: name, name, 'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [hint && `${name}-hint`, errors[name] && `${name}-err`].filter(Boolean).join(' ') || undefined,
  })
  const error = name => errors[name] && <p className="err" id={`${name}-err`}>{errors[name]}</p>
  const input = (name, label, props) => <div className="field"><label htmlFor={name}>{label}</label><input {...attrs(name)} {...props} />{error(name)}</div>

  return (
    <form className="quote" ref={form} method="post" encType="multipart/form-data" action={endpoint?.replace('/ajax/', '/')} noValidate onSubmit={submit} onChange={recheck}>
      <h3>Send us the details</h3>
      <input type="hidden" name="_subject" value="Quote request from the Tareez website" />
      <input type="hidden" name="_template" value="table" />
      {/* Trap for spam bots: people never see it */}
      <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
        <textarea {...attrs('message', true)} rows={short ? 3 : 5} required={!short} />
        <p className="hint" id="message-hint">Please do not include patient names or other patient details.</p>
        {error('message')}
      </div>
      {!short && (
        <div className="field">
          <label htmlFor="file">Attach a file (optional)</label>
          <input {...attrs('file', true)} type="file" accept=".pdf,.jpg,.jpeg,.png" />
          <p className="hint" id="file-hint">PDF, JPG or PNG, up to 10 MB. Do not upload patient scans or prescriptions here.</p>
          {error('file')}
        </div>
      )}
      <div className="field consent">
        <input {...attrs('consent')} type="checkbox" value="yes" required />
        <label htmlFor="consent">I agree that Tareez may use these details to answer my enquiry, as set out in the <Link href="/privacy/">Privacy Policy</Link>.</label>
        {error('consent')}
      </div>
      <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Request a Quote'}</button>
      <p className={`status ${status.kind}`} role="status">{status.text}</p>
    </form>
  )
}

'use client'
import Link from 'next/link'
import { useState } from 'react'

// Wording from the brief. Slides change only when the visitor asks: no autoplay.
const SLIDES = [
  { img: 'technician', label: 'For UK dental practices', title: 'Made to Your Prescription', text: 'Every restoration is custom-made for your patient, based on your written prescription.' },
  { img: 'prosthetics', label: 'Quality-controlled production', title: 'Checked Before It Reaches You', text: 'Each case goes through quality checks and comes with its records, so you know what was made and how.' },
  { img: 'crown', label: 'UK Responsible Person and importer', title: 'UK-Based Support', text: 'Tareez is a UK company. We handle your questions, complaints and any recalls.' },
]

export default function Hero() {
  const [now, setNow] = useState(0)
  const go = by => setNow((now + by + SLIDES.length) % SLIDES.length)
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Introduction">
      <div aria-live="polite">
        {SLIDES.map(({ img, label, title, text }, i) => {
          const H = i ? 'h2' : 'h1'
          return (
            <div className={`slide ${img}`} key={img} hidden={i !== now} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
              <div className="wrap">
                <p className="pill">{label}</p>
                <H>{title}</H>
                <p className="lead">{text}</p>
                <p className="actions"><Link className="btn" href="/contact/">Request a Quote</Link><Link className="btn light" href="/products/">View Products</Link></p>
              </div>
              <img className="shot" src={`/hero/${img}.webp`} alt="" />
            </div>
          )
        })}
      </div>
      <button className="arrow prev" type="button" aria-label="Previous slide" onClick={() => go(-1)} />
      <button className="arrow next" type="button" aria-label="Next slide" onClick={() => go(1)} />
    </section>
  )
}

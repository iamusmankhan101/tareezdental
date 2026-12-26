'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Holds back everything below the fold that globals.css animates with "reveal", then plays it as it scrolls into view.
// Without JavaScript, or with reduced motion, nothing is ever hidden.
export default function Reveal() {
  const path = usePathname()
  useEffect(() => {
    document.querySelectorAll('[data-reveal]').forEach(el => { delete el.dataset.reveal })
    const below = [...document.querySelectorAll('main *, footer *')].filter(el => {
      const box = el.getBoundingClientRect()
      return (box.top >= innerHeight || box.left >= innerWidth) && getComputedStyle(el).animationName === 'reveal'
    })
    const seen = new IntersectionObserver(entries => {
      // Items that arrive together play one after another
      entries.filter(e => e.isIntersecting).forEach(({ target }, i) => {
        target.style.setProperty('--d', `${Math.min(i, 7) * 0.1}s`)
        target.dataset.reveal = 'play'
        seen.unobserve(target)
      })
    })
    below.forEach(el => { el.dataset.reveal = 'wait'; seen.observe(el) })
    return () => seen.disconnect()
  }, [path])
  return null
}

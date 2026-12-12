import { Suspense, startTransition, useEffect, useRef, useState } from 'react'

// Holds the place of a section below the fold and renders it (and downloads
// its code) only when the visitor scrolls near it. `space` reserves roughly the
// section's height (Tailwind classes) so the page doesn't jump while it loads.
// `id` sits on the placeholder too, so navbar #links still find the spot.
// `margin` is how far ahead of the screen it starts (IntersectionObserver
// rootMargin).
//
// Nothing below the fold starts until the page has loaded and the browser is
// idle, so the hero gets the main thread to itself on first paint.
let pageReady
function whenPageReady() {
  if (!pageReady) {
    pageReady = new Promise((resolve) => {
      const idle = () => (window.requestIdleCallback ? requestIdleCallback(resolve, { timeout: 2500 }) : setTimeout(resolve, 600))
      if (document.readyState === 'complete') idle()
      else window.addEventListener('load', idle, { once: true })
    })
  }
  return pageReady
}

function LazySection({ children, space, id, margin = '1200px 0px' }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (show) return
    let io
    let cancelled = false
    whenPageReady().then(() => {
      if (cancelled || !ref.current) return
      // A transition lets React render the section in small slices, so it never
      // blocks taps or scrolling while it mounts.
      io = new IntersectionObserver(([entry]) => entry.isIntersecting && startTransition(() => setShow(true)), { rootMargin: margin })
      io.observe(ref.current)
    })
    return () => {
      cancelled = true
      io?.disconnect()
    }
  }, [show, margin])

  const placeholder = <div ref={ref} id={id} aria-hidden="true" className={space} />
  if (!show) return placeholder
  return <Suspense fallback={<div id={id} aria-hidden="true" className={space} />}>{children}</Suspense>
}

export default LazySection

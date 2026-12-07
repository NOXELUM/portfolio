import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

/** Smooth scroll + the scroll-driven chapters. Returns a cleanup function. */
export function initStory(startTrace) {
  gsap.registerPlugin(ScrollTrigger)

  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // in-page anchors go through Lenis so they glide
  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const id = a.getAttribute('href')
    const el = id === '#top' ? null : document.querySelector(id)
    if (id !== '#top' && !el) return
    e.preventDefault()
    lenis.scrollTo(el ?? 0, { offset: -64, duration: 1.4 })
  }
  document.addEventListener('click', onClick)

  const mm = gsap.matchMedia()

  // chapter 0: the hero lets go as you scroll
  mm.add('(min-width: 1px)', () => {
    const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero .shell', { y: -90, opacity: 0, ease: 'none', scrollTrigger: st })
    gsap.to('.hero .name', { yPercent: -10, ease: 'none', scrollTrigger: st })
    gsap.to('.eclipse-wrap', { y: -90, scale: 1.12, opacity: 0.1, ease: 'none', scrollTrigger: st })
  })

  // desktop: the trace chapter is pinned; the eclipse grows in, the request fires by itself
  mm.add('(min-width: 901px)', () => {
    let ran = false
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.trace', start: 'top top', end: '+=130%', pin: true, scrub: 0.5, anticipatePin: 1,
        onUpdate: self => { if (!ran && self.progress > 0.45) { ran = true; startTrace() } },
      },
    })
    tl.fromTo('.trace-stage', { scale: 0.55, opacity: 0.2 }, { scale: 1, opacity: 1, ease: 'none', duration: 0.35 })
      .fromTo('.trace .tm', { y: 40, opacity: 0.2 }, { y: 0, opacity: 1, ease: 'none', duration: 0.25 }, 0.15)
      .to({}, { duration: 0.6 })

    // project cards stack: each one sinks back as the next slides over it
    const cards = gsap.utils.toArray('.proj')
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return
      // tối dần bằng lớp phủ (opacity) thay vì filter: filter buộc vẽ lại cả thẻ mỗi khung hình, opacity thì chạy trên GPU
      const st = { trigger: cards[i + 1], start: 'top 85%', end: 'top 25%', scrub: true }
      gsap.fromTo(c, { scale: 1 }, { scale: 0.94, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: st })
      gsap.fromTo(c.querySelector('.proj-dim'), { opacity: 0 }, { opacity: 0.45, ease: 'none', scrollTrigger: st })
    })
  })

  // mobile: no pin, just fire the request when the chapter comes into view
  mm.add('(max-width: 900px)', () => {
    ScrollTrigger.create({ trigger: '.trace', start: 'top 60%', once: true, onEnter: startTrace })
  })

  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)

  return () => {
    window.removeEventListener('load', refresh)
    document.removeEventListener('click', onClick)
    mm.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

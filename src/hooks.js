import { useEffect, useRef } from 'react'

export const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches

/** Gắn --x / --y khi con trỏ ở trên phần tử; tùy chọn nghiêng 3D nhẹ. */
export function useSpot(tilt = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer()) return
    let raf = 0, ev = null
    const apply = () => {
      raf = 0
      const e = ev
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      if (tilt && !reduced()) {
        const rx = (y / r.height - 0.5) * -tilt
        const ry = (x / r.width - 0.5) * tilt
        el.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg)`
      }
    }
    const move = (e) => { ev = e; if (!raf) raf = requestAnimationFrame(apply) }
    const leave = () => {
      el.style.transform = ''
    }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [tilt])
  return ref
}

/** Nút/link bị con trỏ hút nhẹ. */
export function useMagnetic(strength = 0.25) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer() || reduced()) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
    }
    const leave = () => {
      el.style.transform = ''
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return ref
}

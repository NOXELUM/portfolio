import { useEffect, useRef } from 'react'
import { reduced, finePointer } from './hooks'

const CELL = 28
const R = 170

/** A grid of "noxels" that light up (cyan → lime) around the cursor. Pauses off-screen. */
export default function PixelField() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const parent = cv.parentElement
    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1
    let heat = new Float32Array(0)
    let px = -9999, py = -9999
    let raf = 0, visible = true
    const still = reduced()

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = parent.clientWidth; h = parent.clientHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL)
      heat = new Float32Array(cols * rows)
      if (still) for (let i = 0; i < 70; i++) heat[(Math.random() * heat.length) | 0] = 0.25 + Math.random() * 0.5
      draw()
    }

    // bảng màu dựng sẵn (tránh tạo chuỗi rgb() cho từng ô mỗi khung hình)
    const LUT = Array.from({ length: 33 }, (_, i) => {
      const t = i / 32
      return `rgb(${Math.round(56 + 134 * t)},${Math.round(212 + 28 * t)},${Math.round(242 + 13 * t)})`
    })

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      // lưới chấm mờ: gom thành một path, tô một lần
      ctx.globalAlpha = 0.14
      ctx.fillStyle = '#7f9db0'
      ctx.beginPath()
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) ctx.rect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2)
      ctx.fill()
      // chỉ vẽ các ô đang sáng
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = heat[y * cols + x]
          if (v <= 0.02) continue
          const cx = x * CELL + CELL / 2, cy = y * CELL + CELL / 2
          const s = (CELL - 8) * (0.35 + 0.65 * v)
          ctx.globalAlpha = Math.min(1, v * 0.95)
          ctx.fillStyle = LUT[Math.round(Math.min(1, Math.max(0, (cx / w) * 0.8 + (y % 3) * 0.05 + (1 - v) * 0.2)) * 32)]
          ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      for (let i = 0; i < heat.length; i++) heat[i] *= 0.925
      if (Math.random() < 0.4) heat[(Math.random() * heat.length) | 0] = 0.35 + Math.random() * 0.4
      const c0 = Math.max(0, Math.floor((px - R) / CELL)), c1 = Math.min(cols - 1, Math.ceil((px + R) / CELL))
      const r0 = Math.max(0, Math.floor((py - R) / CELL)), r1 = Math.min(rows - 1, Math.ceil((py + R) / CELL))
      for (let y = r0; y <= r1; y++) for (let x = c0; x <= c1; x++) {
        const d = Math.hypot(x * CELL + CELL / 2 - px, y * CELL + CELL / 2 - py)
        if (d < R) { const v = Math.pow(1 - d / R, 1.4); const i = y * cols + x; if (v > heat[i]) heat[i] = v }
      }
      draw()
    }

    const onMove = (e) => { const r = parent.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top }
    const onLeave = () => { px = py = -9999 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    const ro = new ResizeObserver(resize)
    io.observe(parent); ro.observe(parent)
    resize()
    if (!still) {
      raf = requestAnimationFrame(tick)
      if (finePointer()) {
        window.addEventListener('pointermove', onMove)
        parent.addEventListener('pointerleave', onLeave)
      }
    }
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      window.removeEventListener('pointermove', onMove); parent.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}

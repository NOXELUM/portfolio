import { useEffect, useRef, useState } from 'react'
import { reduced, finePointer } from './hooks'
import { trace, prs } from './data'

const D = Math.PI / 180
const NODE_TH = [170, 130, 90, 50, 10].map(d => d * D) // front arc, left → right
const STARS = [[0.1, 0.17], [0.24, 0.09], [0.4, 0.15], [0.58, 0.07], [0.76, 0.14], [0.9, 0.06]]
const CYCLE = 8 // seconds

/**
 * One scene, three ideas:
 *  - eclipse: dark disc, glowing ring, light leans toward the cursor
 *  - request trace: a light pulse travels client → route → guard → prisma → postgres (front of the ring) and returns behind the disc
 *  - PR constellation: the 6 merged pull requests as stars, hover for the branch
 */
export default function Eclipse({ lang, mode = 'ambient', runKey = 0, onStep, onDone }) {
  const wrap = useRef(null)
  const cv = useRef(null)
  const hover = useRef(null)
  const [tip, setTip] = useState(null)
  const langRef = useRef(lang)
  langRef.current = lang
  const cb = useRef({ onStep, onDone, mode })
  cb.current = { onStep, onDone, mode }
  const run = useRef({ t0: null, step: 0, done: false, fire: 0 })

  useEffect(() => {
    if (!runKey) return
    const r = run.current
    r.t0 = performance.now() / 1000; r.step = 0; r.done = false; r.fire++
    if (reduced()) { trace.forEach((_, i) => cb.current.onStep?.(i)); cb.current.onDone?.(); r.t0 = null }
  }, [runKey])

  useEffect(() => {
    const canvas = cv.current, box = wrap.current
    const ctx = canvas.getContext('2d')
    let S = 0, dpr = 1, raf = 0, visible = true
    const still = reduced()
    const light = { x: -0.7, y: -0.55, tx: -0.7, ty: -0.55 }
    const bg = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.3, p: Math.random() * 6 }))

    const geo = () => ({ cx: S * 0.5, cy: S * 0.58, R: S * 0.16, rx: S * 0.45, ry: S * 0.115, tilt: -14 * D })
    const pt = (th) => {
      const g = geo()
      const x = Math.cos(th) * g.rx, y = Math.sin(th) * g.ry
      const c = Math.cos(g.tilt), s = Math.sin(g.tilt)
      return { x: g.cx + x * c - y * s, y: g.cy + x * s + y * c }
    }
    const arc = (a, b) => {
      ctx.beginPath()
      for (let i = 0; i <= 60; i++) { const p = pt(a + (b - a) * (i / 60)); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y) }
    }
    const sq = (x, y, s, color, a) => {
      ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.globalAlpha = 1
    }
    const pulse = (head, a, color) => {
      for (let k = 0; k < 16; k++) { const p = pt(head + k * 0.03); sq(p.x, p.y, 7 - k * 0.32, color, a * (1 - k / 16)) }
    }

    const draw = (ts) => {
      const g = geo()
      const t = still ? 2.4 : ts / 1000
      const interactive = cb.current.mode === 'run'
      const r = run.current
      let ph = interactive ? -1 : t % CYCLE
      if (interactive && r.t0 !== null) {
        ph = t - r.t0
        while (r.step < NODE_TH.length && ph >= 0.6 + 4 * ((170 * D - NODE_TH[r.step]) / (160 * D))) cb.current.onStep?.(r.step++)
        if (ph > 7.7 && !r.done) { r.done = true; cb.current.onDone?.() }
        if (ph > 10.5) { r.t0 = null; ph = -1 }
      }
      ctx.clearRect(0, 0, S, S)
      light.x += (light.tx - light.x) * 0.08; light.y += (light.ty - light.y) * 0.08

      // sky
      for (const b of bg) { ctx.globalAlpha = 0.18 + 0.2 * Math.sin(t * 0.8 + b.p); ctx.fillStyle = '#9be8ff'; ctx.fillRect(b.x * S, b.y * S, b.r, b.r) }
      ctx.globalAlpha = 1

      // constellation (PRs)
      ctx.strokeStyle = 'rgba(155,232,255,0.22)'; ctx.lineWidth = 1; ctx.beginPath()
      STARS.forEach(([x, y], i) => (i ? ctx.lineTo(x * S, y * S) : ctx.moveTo(x * S, y * S))); ctx.stroke()
      STARS.forEach(([x, y], i) => {
        const h = hover.current?.kind === 's' && hover.current.i === i
        const tw = 0.75 + 0.25 * Math.sin(t * 1.4 + i)
        sq(x * S, y * S, h ? 11 : 7, '#e9f6fb', h ? 1 : tw)
        if (h) { ctx.strokeStyle = 'rgba(155,232,255,0.6)'; ctx.strokeRect(x * S - 9, y * S - 9, 18, 18) }
      })

      // back half of the ring + response pulse (hidden by the disc)
      arc(0, -Math.PI); ctx.strokeStyle = 'rgba(56,212,242,0.28)'; ctx.lineWidth = 1.5; ctx.stroke()
      if (!still && ph > 5 && ph < 7.8) { const u = (ph - 5) / 2.6; pulse((10 - 180 * u) * D, 0.55, '#38d4f2') }

      // glow + disc
      const gl = ctx.createRadialGradient(g.cx + light.x * g.R * 0.4, g.cy + light.y * g.R * 0.4, g.R * 0.8, g.cx, g.cy, g.R * 2.6)
      gl.addColorStop(0, 'rgba(56,212,242,0.22)'); gl.addColorStop(1, 'rgba(56,212,242,0)')
      ctx.fillStyle = gl; { const gr = g.R * 2.6; ctx.fillRect(g.cx - gr, g.cy - gr, gr * 2, gr * 2) }
      const body = ctx.createRadialGradient(g.cx + light.x * g.R * 0.5, g.cy + light.y * g.R * 0.5, g.R * 0.1, g.cx, g.cy, g.R)
      body.addColorStop(0, '#0d2736'); body.addColorStop(0.55, '#030a10'); body.addColorStop(1, '#01040a')
      ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, 0, 7); ctx.fillStyle = body; ctx.fill()
      const rim = ctx.createLinearGradient(g.cx + light.x * g.R, g.cy + light.y * g.R, g.cx - light.x * g.R, g.cy - light.y * g.R)
      rim.addColorStop(0, 'rgba(190,240,255,1)'); rim.addColorStop(0.5, 'rgba(56,212,242,0.35)'); rim.addColorStop(1, 'rgba(56,212,242,0.04)')
      ctx.save(); ctx.shadowColor = 'rgba(56,212,242,0.9)'; ctx.shadowBlur = 26
      ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, 0, 7); ctx.strokeStyle = rim; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore()

      // front half of the ring
      const fr = ctx.createLinearGradient(pt(Math.PI).x, 0, pt(0).x, 0)
      fr.addColorStop(0, 'rgba(56,212,242,0.25)'); fr.addColorStop(0.5, 'rgba(155,232,255,0.95)'); fr.addColorStop(1, 'rgba(56,212,242,0.25)')
      ctx.save(); ctx.shadowColor = 'rgba(56,212,242,0.8)'; ctx.shadowBlur = 12
      arc(0, Math.PI); ctx.strokeStyle = fr; ctx.lineWidth = 2; ctx.stroke(); ctx.restore()

      // nodes + request pulse
      NODE_TH.forEach((th, i) => {
        const p = pt(th)
        const ti = 0.6 + 4 * ((170 * D - th) / (160 * D))
        const flash = still ? 0 : ph >= ti ? Math.max(0, 1 - (ph - ti) / 0.9) : 0
        const kept = interactive && ph >= ti ? 1 : 0 // stays lit after the pulse passed
        const h = hover.current?.kind === 'n' && hover.current.i === i
        const size = h ? 15 : 10 + flash * 5
        sq(p.x, p.y, size + 8, '#38d4f2', 0.12 + flash * 0.3 + (h ? 0.25 : 0))
        sq(p.x, p.y, size, h || flash > 0.2 || kept ? '#e9f6fb' : '#9be8ff', interactive && !kept && !h ? 0.55 : 1)
      })
      if (!still && ph > 0.6 && ph < 4.7) { const u = Math.min(1, (ph - 0.6) / 4); pulse((170 - 160 * u) * D, 1, '#e9f6fb') }

      // labels on the canvas
      ctx.font = '11px "JetBrains Mono Variable", monospace'; ctx.fillStyle = 'rgba(127,157,176,0.9)'
      ctx.fillText(ph > 0.6 && ph < 4.7 ? '→ request' : ph > 5 && ph < 7.8 ? '← 200 OK' : '', g.cx - 30, g.cy + g.ry + 56)
    }

    const loop = (ts) => { raf = requestAnimationFrame(loop); if (visible) draw(ts) }
    const resize = () => {
      S = box.clientWidth; dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = S * dpr; canvas.height = S * dpr; canvas.style.width = S + 'px'; canvas.style.height = S + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) draw(0)
    }
    const ro = new ResizeObserver(resize); ro.observe(box); resize()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(box)
    if (!still) raf = requestAnimationFrame(loop)

    const onWin = (e) => {
      const r = box.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.58)
      const m = Math.hypot(dx, dy) || 1
      light.tx = dx / m; light.ty = dy / m
    }
    if (finePointer()) window.addEventListener('pointermove', onWin)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect(); const k = S / (r.width || S)
      const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k
      let found = null; let tp = null
      NODE_TH.forEach((th, i) => {
        const p = pt(th)
        if (Math.hypot(p.x - x, p.y - y) < 16) { found = { kind: 'n', i }; tp = { x: p.x, y: p.y, title: trace[i].title, text: trace[i].text[langRef.current] } }
      })
      STARS.forEach(([sx, sy], i) => {
        if (Math.hypot(sx * S - x, sy * S - y) < 14) { found = { kind: 's', i }; tp = { x: sx * S, y: sy * S, title: `PR #${prs[i].n}`, sub: prs[i].branch, text: prs[i].text[langRef.current] } }
      })
      hover.current = found; canvas.style.cursor = found ? 'pointer' : 'default'; setTip(tp)
      if (still) draw(0)
    }
    const onLeave = () => { hover.current = null; setTip(null); if (still) draw(0) }
    canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onWin)
      canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const below = tip && tip.y < 200
  return (
    <div className="eclipse" ref={wrap} role="img" aria-label="Request trace and pull request constellation for Sports Center Management">
      <canvas ref={cv} />
      <span className="ecl-cap top">6 PR · Sports Center</span>
      <span className="ecl-cap bottom">request trace · Sports Center</span>
      {tip && (
        <div className={`ecl-tip${below ? ' below' : ''}`} style={{ left: Math.min(Math.max(tip.x, 110), (wrap.current?.clientWidth ?? 500) - 110), top: tip.y }}>
          <b>{tip.title}</b>
          {tip.sub && <code>{tip.sub}</code>}
          <span>{tip.text}</span>
        </div>
      )}
      <ul className="sr-only">
        {trace.map(t => <li key={t.title}>{t.title}: {t.text[lang]}</li>)}
        {prs.map(p => <li key={p.n}>PR #{p.n} ({p.branch}): {p.text[lang]}</li>)}
      </ul>
    </div>
  )
}

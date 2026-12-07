import { useEffect, useRef, useState } from 'react'
import { reduced } from './hooks'
import { BongoCat } from './BongoCat'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const COLS = 6
const BASE_RX = 56
const BASE_RZ = -32

/**
 * Isometric keyboard built from plain CSS 3D (no WebGL, no library).
 * - the board leans slightly toward the pointer
 * - keys near the pointer sink in a wave, the closest one goes all the way down
 * - pressing a key sends a "request" and prints the result in the log line
 */
export default function Keyboard({ keys, hint, learningText, usedText, noneText }) {
  const wrap = useRef(null)
  const board = useRef(null)
  const btns = useRef([])
  const [log, setLog] = useState([])
  const [flash, setFlash] = useState(null)
  const [paw, setPaw] = useState('idle')
  const lastPawRef = useRef('right')
  const pawTimer = useRef(null)

  // mèo gõ luân phiên tay trái/phải mỗi lần có tác động
  const triggerTap = () => {
    const nextPaw = lastPawRef.current === 'left' ? 'right' : 'left'
    lastPawRef.current = nextPaw
    setPaw(nextPaw)
    if (pawTimer.current) window.clearTimeout(pawTimer.current)
    pawTimer.current = window.setTimeout(() => setPaw('idle'), 140)
  }

  // gõ bàn phím thật cũng làm mèo gõ theo
  useEffect(() => {
    const onKeyDown = () => triggerTap()
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (pawTimer.current) window.clearTimeout(pawTimer.current)
    }
  }, [])

  useEffect(() => {
    const w = wrap.current
    const b = board.current
    if (!w || !b) return
    const still = reduced()
    const press = keys.map(() => 0)
    const target = keys.map(() => 0)
    let rx = BASE_RX, rz = BASE_RZ, trx = BASE_RX, trz = BASE_RZ
    let inside = false
    let raf = 0
    let px = 0, py = 0

    const fit = () => w.style.setProperty('--s', String(Math.max(0.42, Math.min(1.3, w.clientWidth / 760))))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(w)

    const paint = () => {
      raf = 0
      let busy = false
      for (let i = 0; i < keys.length; i++) {
        press[i] += (target[i] - press[i]) * 0.28
        if (Math.abs(target[i] - press[i]) < 0.01) press[i] = target[i]
        else busy = true
        btns.current[i]?.style.setProperty('--press', press[i].toFixed(3))
      }
      if (!still) {
        rx += (trx - rx) * 0.08
        rz += (trz - rz) * 0.08
        if (Math.abs(trx - rx) > 0.05 || Math.abs(trz - rz) > 0.05) busy = true
        b.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
        b.style.setProperty('--rz', `${rz.toFixed(2)}deg`)
      }
      if (busy || inside) raf = requestAnimationFrame(paint)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(paint) }

    const aim = () => {
      const r = w.getBoundingClientRect()
      const nx = (px - r.left) / r.width - 0.5
      const ny = (py - r.top) / r.height - 0.5
      trz = BASE_RZ + nx * 18
      trx = BASE_RX - ny * 10
      let best = -1, bd = 1e9
      btns.current.forEach((el, i) => {
        if (!el) return
        const k = el.getBoundingClientRect()
        const d = Math.hypot(px - (k.left + k.width / 2), py - (k.top + k.height / 2))
        const reach = Math.max(70, k.width * 1.7)
        target[i] = Math.max(0, 1 - d / reach) * 0.55
        if (d < bd) { bd = d; best = i }
      })
      if (best >= 0 && bd < btns.current[best].getBoundingClientRect().width * 0.55) target[best] = 1
    }

    const move = (e) => {
      if (e.pointerType === 'touch') return
      px = e.clientX; py = e.clientY; inside = true
      if (!still) aim()
      kick()
    }
    const leave = () => {
      inside = false
      trx = BASE_RX; trz = BASE_RZ
      target.fill(0)
      kick()
    }
    const tap = (i) => { press[i] = 1; target[i] = 0; kick() }

    w.addEventListener('pointermove', move)
    w.addEventListener('pointerleave', leave)
    const handlers = btns.current.map((el, i) => {
      const h = () => tap(i)
      el?.addEventListener('click', h)
      return h
    })
    return () => {
      w.removeEventListener('pointermove', move)
      w.removeEventListener('pointerleave', leave)
      btns.current.forEach((el, i) => el?.removeEventListener('click', handlers[i]))
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [keys])

  const send = (i) => {
    const k = keys[i]
    const status = k.learning ? '202 Accepted' : '200 OK'
    const note = k.learning ? learningText : k.used.length ? `${usedText} ${k.used.map(u => u.id).join(' ')}` : noneText
    setLog(l => [`> GET /stack/${slug(k.name)}  ${status} · ${note}`, ...l].slice(0, 3))
    setFlash(i)
    triggerTap()
    window.setTimeout(() => setFlash(f => (f === i ? null : f)), 700)
  }

  return (
    <div className="kb keyboard-container" ref={wrap}>
      <BongoCat paw={paw} />
      <div className="kb-stage">
        <div className="kb-board" ref={board} style={{ '--cols': COLS }}>
          <div className="kb-plate" aria-hidden="true"><i /><i /><i /><i /></div>
          {keys.map((k, i) => (
            <button
              key={k.name}
              type="button"
              ref={el => { btns.current[i] = el }}
              className={`kb-key g${k.gi}${k.learning ? ' learn' : ''}${flash === i ? ' on' : ''}`}
              style={{ '--col': i % COLS, '--row': Math.floor(i / COLS) }}
              onClick={() => send(i)}
              aria-label={`${k.name}${k.used.length ? ' — ' + k.used.map(u => u.title).join(', ') : ''}`}
            >
              <span className="cap">
                <i className="face top"><em className={k.label.length > 7 ? 'sm' : undefined}>{k.label}</em>{k.used.length > 0 && <b>{k.used.map(u => u.id).join(' ')}</b>}</i>
                <i className="face sf" /><i className="face sb" /><i className="face sl" /><i className="face sr" />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="kb-log" aria-live="polite">
        {log.length === 0 ? <p className="dim">{hint}</p> : log.map((l, i) => <p key={l + i} className={i === 0 ? 'new' : 'dim'}>{l}</p>)}
      </div>
    </div>
  )
}

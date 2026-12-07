import { forwardRef, useCallback, useImperativeHandle, useState } from 'react'
import Eclipse from './Eclipse'
import { Split } from './Split'
import { trace, traceStory } from './data'

const Play = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
)

const Trace = forwardRef(function Trace({ lang }, ref) {
  const [runKey, setRunKey] = useState(0)
  const [phase, setPhase] = useState('idle')
  const [lines, setLines] = useState([])

  const start = useCallback(() => {
    if (phase === 'run') return
    setPhase('run')
    setLines([{ text: traceStory.head, kind: 'head' }])
    setRunKey(k => k + 1)
  }, [phase])
  useImperativeHandle(ref, () => ({ start }), [start])

  const onStep = useCallback((i) => {
    setLines(l => [...l, { kind: 'step', name: trace[i].title, text: traceStory.steps[i][lang] }])
  }, [lang])
  const onDone = useCallback(() => {
    setLines(l => [...l, { kind: 'res', text: traceStory.res }])
    setPhase('done')
  }, [])

  return (
    <section className="trace" id="trace">
      <div className="trace-in shell">
        <div className="trace-copy">
          <span className="eyebrow" data-reveal>01 / {traceStory.eyebrow[lang]}</span>
          <h2 className="split" data-split aria-label={traceStory.title[lang]}><Split text={traceStory.title[lang]} /></h2>
          <p className="lead" data-reveal>{traceStory.lead[lang]}</p>
          <div className="trace-cta" data-reveal>
            <button className="btn primary" onClick={start} disabled={phase === 'run'}>
              <Play size={15} /> {phase === 'run' ? traceStory.running[lang] : phase === 'done' ? traceStory.again[lang] : traceStory.send[lang]}
            </button>
            <span className="note">{traceStory.note[lang]}</span>
          </div>
          <div className="tm" aria-live="polite">
            <div className="tm-bar"><i /><i /><i /><span>noxelum / trace</span></div>
            <div className="tm-body">
              {lines.length === 0 && <p className="idle">&gt; _</p>}
              {lines.map((l, i) => (
                <p key={i} className={`ln ${l.kind}`}>
                  {l.kind === 'head' && <><span className="k">&gt;</span> {l.text}</>}
                  {l.kind === 'step' && <><span className="ok">✓</span><span className="nm">{l.name}</span><span className="tx">{l.text}</span></>}
                  {l.kind === 'res' && <><span className="k">←</span> {l.text}</>}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="trace-stage">
          <Eclipse lang={lang} mode="run" runKey={runKey} onStep={onStep} onDone={onDone} />
        </div>
      </div>
    </section>
  )
})
export default Trace

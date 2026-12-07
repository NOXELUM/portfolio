import { Fragment } from 'react'

/** Splits text into words > chars so CSS can reveal it letter by letter. Pure React (no DOM mutation). */
export function Split({ text }) {
  let n = 0
  return (
    <span aria-hidden="true">
      {text.split(' ').map((w, wi) => (
        <Fragment key={wi}>
          <span className="w">
            {[...w].map((c, ci) => <span className="c" key={ci} style={{ '--i': n++ }}>{c}</span>)}
          </span>
          {' '}
        </Fragment>
      ))}
    </span>
  )
}

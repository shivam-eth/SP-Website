import { questions } from './rounds'

export default function DecisionsGame({ round, active, run }) {
  const { index, choice, score } = round
  const { title, options, answer, result } = questions[index]
  const last = index === questions.length - 1
  return (
    <div className="play-round">
      <div className="round-progress">
        <span aria-hidden="true">{questions.map((q, i) =>
          <i key={q.title} className={i <= index ? 'lit' : ''} />)}</span>
        Decision {index + 1} of {questions.length}
      </div>
      <strong>{title}</strong>
      {choice === null ? (
        <div className="round-choices">
          {options.map((label, i) => (
            <button key={label} type="button" disabled={!active} onClick={() => run(String(i + 1))}>
              <kbd>{i + 1}</kbd>{label}
            </button>
          ))}
        </div>
      ) : (
        <>
          <p className="choice">You chose “{options[choice]}”. {choice === answer ? 'We agree.' : 'I went another way.'}</p>
          <p>{result}</p>
          {last && <strong className="score">We matched on {score} of {questions.length} decisions. {score === questions.length && ' =^.^='}</strong>}
          {active && <button type="button" onClick={() => run(last ? 'play' : 'next')}>{last ? 'Play again' : 'Next decision'}</button>}
        </>
      )}
    </div>
  )
}

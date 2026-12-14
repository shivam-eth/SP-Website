export const questions = [
  {
    title: 'Doctors need an AI assistant. What would you ship first?',
    options: ['A complete clinical assistant', 'Prescription drafts and history summaries'],
    answer: 1,
    result: 'I picked two tasks for Vuelo. We shipped months earlier and used feedback from doctors to plan the next release.',
  },
  {
    title: 'Buyers keep asking about outages. What would you put first on the roadmap?',
    options: ['Network reliability', 'The oldest feature requests'],
    answer: 0,
    result: 'I put reliability first at Instanodes and told customers what would wait. Demos stopped stalling and conversion improved.',
  },
  {
    title: 'An exchange needs more trading activity. Which idea would you try first?',
    options: ['Pay market makers', 'Run a points competition'],
    answer: 1,
    result: 'I designed a competition that drew 1,000 to 1,500 active users and $1.1M in trading volume in three months.',
  },
]

export const firstRound = { index: 0, score: 0, choice: null }

export function advance(round, command) {
  if (round.choice === null && ['1', '2'].includes(command)) {
    const choice = Number(command) - 1
    const match = choice === questions[round.index].answer
    return { ...round, choice, score: round.score + Number(match) }
  }
  if (round.choice !== null && command === 'next' && round.index < questions.length - 1) {
    return { ...round, index: round.index + 1, choice: null }
  }
}

// Tiny, filtered-sounding tick synthesized locally. No audio request or loop.
let context
let last = -1
export function startContext() {
  if (!window.AudioContext) return
  context ??= new AudioContext()
  if (context.state === 'suspended') context.resume().catch(() => {})
}

export function tick() {
  if (context?.state !== 'running') return
  const now = context.currentTime
  if (now - last < 0.095) return
  last = now
  const note = context.createOscillator()
  const level = context.createGain()
  note.frequency.setValueAtTime(860, now)
  note.frequency.exponentialRampToValueAtTime(510, now + 0.038)
  level.gain.setValueAtTime(0, now)
  level.gain.linearRampToValueAtTime(0.024, now + 0.004)
  level.gain.exponentialRampToValueAtTime(0.00001, now + 0.058)
  note.connect(level).connect(context.destination)
  note.start(now)
  note.stop(now + 0.06)
}

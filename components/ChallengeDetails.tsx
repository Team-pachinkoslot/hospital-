'use client'

import Link from 'next/link'
import { useState } from 'react'
import { cases } from '@/data/cases'
import { useProgress } from '@/components/ProgressProvider'

export default function ChallengeDetails({ index }: Readonly<{ index: number }>) {
  const item = cases[index]
  const { complete } = useProgress()
  const [answers, setAnswers] = useState<string[]>(() => item.tasks.map(() => ''))
  const [status, setStatus] = useState<(boolean | null)[]>(() => item.tasks.map(() => null))
  const [showHint, setShowHint] = useState(false)
  const completed = status.every((answer) => answer === true)

  function check(taskIndex: number) {
    const correct = answers[taskIndex].trim().toUpperCase() === item.tasks[taskIndex][1].toUpperCase()
    const nextStatus = status.map((value, index) => index === taskIndex ? correct : value)
    setStatus(nextStatus)
    if (nextStatus.every((answer) => answer === true)) complete(index)
  }

  function downloadEvidence() {
    const url = URL.createObjectURL(new Blob([item.evidence], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'evidence.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <>
      <Link href="/challenges"><button>← Challenges</button></Link>
      <h1>{item.title}</h1>
      <p>{item.subtitle} · {item.level} · {item.xp} XP</p>
      <article>
        <h3>Scenario</h3>
        <p>{item.scenario}</p>
        <h3>Evidence</h3>
        <pre>{item.evidence}</pre>
        <button onClick={downloadEvidence}>Download evidence</button>
      </article>
      <article>
        <h3>Tasks</h3>
        {item.tasks.map((task, taskIndex) => (
          <div key={task[0]} className="task">
            <label htmlFor={`answer-${taskIndex}`}>{taskIndex + 1}. {task[0]}</label><br />
            <input
              id={`answer-${taskIndex}`}
              autoComplete="off"
              value={answers[taskIndex]}
              onChange={(event) => setAnswers((current) => current.map((value, index) => index === taskIndex ? event.target.value : value))}
              onKeyDown={(event) => {
                if (event.key === 'Enter') check(taskIndex)
              }}
            />
            <button onClick={() => check(taskIndex)}>Submit</button>
            {status[taskIndex] !== null && (
              <span className={status[taskIndex] ? 'ok' : 'bad'}>
                {status[taskIndex] ? '✓ Correct' : 'Try again'}
              </span>
            )}
          </div>
        ))}
        <button onClick={() => setShowHint(true)}>Show hint</button>
        {showHint && <p>{item.hint}</p>}
        {completed && (
          <div>
            <h2>Challenge completed!</h2>
            <p>{item.summary}</p>
            <Link href="/"><button>Dashboard</button></Link>
          </div>
        )}
      </article>
    </>
  )
}

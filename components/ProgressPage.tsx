'use client'

import { cases } from '@/data/cases'
import { useProgress } from '@/components/ProgressProvider'
import StatsTiles from '@/components/StatsTiles'

export default function ProgressPage() {
  const { done } = useProgress()

  return (
    <>
      <h1>Progress</h1>
      <StatsTiles />
      <article>
        {cases.map((item, index) => (
          <p key={item.title}>{done.includes(index) ? '✓' : '○'} {item.title}</p>
        ))}
      </article>
    </>
  )
}

'use client'

import Link from 'next/link'
import { useState } from 'react'
import { cases } from '@/data/cases'
import { useProgress } from '@/components/ProgressProvider'
import StatsTiles from '@/components/StatsTiles'

type ChallengeHomeProps = {
  only?: boolean
}

export default function ChallengeHome({ only = false }: ChallengeHomeProps) {
  const { done } = useProgress()
  const [filter, setFilter] = useState('All')
  const visible = cases
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => filter === 'All' || filter === item.level)

  return (
    <>
      <header>
        <h1>{only ? 'Challenges' : 'Dashboard'}</h1>
        <small className="ok">● LOCAL LAB</small>
      </header>
      <div className="hero">
        <small>INCIDENT RESPONSE TRAINING</small>
        <h1>Protect the hospital.</h1>
        <p>医療インシデントを調査し、セキュリティ対策を学ぶ。</p>
      </div>
      <StatsTiles />
      <h2>Medical Challenges</h2>
      <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="難易度で絞り込む">
        <option>All</option>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>
      <div className="cards">
        {visible.map(({ item, index }) => (
          <div key={item.title} className="tile">
            <div className="glyph">{item.glyph}</div>
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
            <p className={item.level.toLowerCase()}>
              {item.level} · {item.xp} XP {done.includes(index) ? ' · ✓ SOLVED' : ''}
            </p>
            <Link href={`/challenges/${index}`}><button className="primary">Start challenge</button></Link>
          </div>
        ))}
      </div>
    </>
  )
}

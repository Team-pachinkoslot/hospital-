'use client'

import { useProgress } from '@/components/ProgressProvider'

export default function StatsTiles() {
  const { done, totalXp, rank, total } = useProgress()

  return (
    <div className="stats">
      <div className="tile"><small>COMPLETED</small><strong>{done.length} / {total}</strong></div>
      <div className="tile"><small>TOTAL XP</small><strong>{totalXp}</strong></div>
      <div className="tile"><small>RANK</small><strong>{rank}</strong></div>
    </div>
  )
}

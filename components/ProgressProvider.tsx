'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { cases } from '@/data/cases'

type ProgressContextValue = {
  done: number[]
  complete: (index: number) => void
  totalXp: number
  rank: string
  total: number
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [done, setDone] = useState<number[]>([])

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('medsecDone') || '[]')
      if (Array.isArray(saved) && saved.every((value) => Number.isInteger(value) && value >= 0 && value < cases.length)) {
        setDone(saved)
      }
    } catch {
      localStorage.removeItem('medsecDone')
    }
  }, [])

  const complete = useCallback((index: number) => {
    setDone((current) => {
      if (current.includes(index)) return current
      const updated = [...current, index]
      try {
        localStorage.setItem('medsecDone', JSON.stringify(updated))
      } catch {
        console.error('Unable to save challenge progress to local storage.')
      }
      return updated
    })
  }, [])

  const value = useMemo(
    () => ({
      done,
      complete,
      totalXp: cases.reduce((sum, item, index) => sum + (done.includes(index) ? item.xp : 0), 0),
      rank: done.length >= 4 ? 'Analyst' : 'Recruit',
      total: cases.length,
    }),
    [done, complete],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used within ProgressProvider.')
  return context
}

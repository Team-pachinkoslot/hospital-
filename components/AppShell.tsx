'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'

export default function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <aside>
        <h2>✚ MEDSEC LAB</h2>
        <small>MEDICAL CYBER RANGE</small>
        <nav>
          <Link href="/"><button>▦ Dashboard</button></Link>
          <Link href="/challenges"><button>◇ Challenges</button></Link>
          <Link href="/progress"><button>◎ Progress</button></Link>
        </nav>
        <p>LOCAL TRAINING<br />架空の医療データのみ使用</p>
      </aside>
      <main>{children}</main>
    </>
  )
}

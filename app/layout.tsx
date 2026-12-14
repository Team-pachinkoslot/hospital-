import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import AppShell from '@/components/AppShell'
import { ProgressProvider } from '@/components/ProgressProvider'

export const metadata: Metadata = {
  title: 'MEDSEC LAB',
  description: '医療インシデント対応トレーニング',
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  )
}

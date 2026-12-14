import { notFound } from 'next/navigation'
import ChallengeDetails from '@/components/ChallengeDetails'
import { cases } from '@/data/cases'

export function generateStaticParams() {
  return cases.map((_, index) => ({ id: String(index) }))
}

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const index = Number(id)
  if (!Number.isInteger(index) || index < 0 || index >= cases.length) notFound()
  return <ChallengeDetails index={index} />
}

import { DashboardPage } from './DashboardPage'

export default async function DashboardRoutePage({ searchParams }: { searchParams: Promise<{ google?: string }> }) {
  return <DashboardPage result={(await searchParams).google} />
}

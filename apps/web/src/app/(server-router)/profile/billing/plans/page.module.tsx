import type { Metadata } from 'next'

import { PlansSummary } from './BillingPlansSummary'

export const metadata: Metadata = {
  title: 'Billing Plans - Devopness',
  description: 'Manage your billing plans on Devopness.',
}

export default function PlansSummaryPage() {
  return <PlansSummary />
}

import type { Metadata } from 'next'

import { BillingAndPlansSummary } from './BillingSummary'

export const metadata: Metadata = {
  title: 'Billing - Devopness',
  description: 'Manage your billing and subscription plans on Devopness.',
}

export default function BillingAndPlansSummaryPage() {
  return <BillingAndPlansSummary />
}

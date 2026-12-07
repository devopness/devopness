import { createFileRoute } from '@tanstack/react-router'

import { PlansSummary } from './-components/BillingPlansSummary'

const headMetadata = {
  meta: [
    {
      title: 'Billing Plans - Devopness',
      name: 'description',
      content: 'Manage your billing plans on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/billing/plans/')({
  component: () => {
    return <PlansSummary />
  },
  head: () => headMetadata,
})

import { createFileRoute } from '@tanstack/react-router'

import { BillingAndPlansSummary } from './-components/BillingSummary'

const headMetadata = {
  meta: [
    {
      title: 'Billing - Devopness',
      name: 'description',
      content: 'Manage your billing and subscription plans on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/profile/billing/')({
  component: () => {
    return <BillingAndPlansSummary />
  },
  head: () => headMetadata,
})

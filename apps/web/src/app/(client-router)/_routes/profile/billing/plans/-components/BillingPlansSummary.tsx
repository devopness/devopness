import type { BillingProduct } from '@hooks/static'
import { useBillingPlans } from '@hooks/static'
import { useUserUrls } from 'src/services/hooks/user/userUrls'

import { BannerActivePlan } from './BannerActivePlan'
import { PlansCards } from './PlansCards'
import { PageContainer } from './styled'

type BillingProductWithFeatures = BillingProduct & {
  features: string[]
}

function PlansSummary() {
  const { data } = useBillingPlans({
    shouldFetch: true,
  })

  const { data: userUrls } = useUserUrls({
    shouldFetch: true,
  })

  const subscriptionProducts: BillingProductWithFeatures[] = data?.map(
    (product) => {
      // TODO: Replace this manual addition of features once the API provides them.
      // Adds the features for each subscription plan manually because the API does not
      // return this information. Features are critical for users to understand what
      // each plan includes and make informed decisions when selecting a plan.
      // This ensures the UI can display a complete view of plan benefits alongside
      // pricing and limits, improving the user experience.
      let features: string[] = []

      if (product.name === 'Devopness Pro') {
        features = [
          '2 projects',
          '4 environments',
          '2 teams',
          '10 servers',
          '10 applications (server or serverless)',
          '7-day log retention',
          'Community support',
          'RBAC: Pre-defined roles',
        ]
      }

      if (product.name === 'Devopness Growth') {
        features = [
          'Unlimited projects',
          'Unlimited environments',
          'Unlimited teams',
          'Unlimited servers',
          'Unlimited applications (server or serverless)',
          '30-day log retention',
          'Email support',
          'RBAC: Custom roles',
        ]
      }

      return {
        ...product,
        features,
      }
    }
  ) as BillingProductWithFeatures[]

  const customerPortalUrl = userUrls?.billing_management_url

  // The current API flow does not support plan changes directly. When a portal URL
  // exists we guide users there first so they can cancel before selecting a new plan.
  if (customerPortalUrl) {
    return <BannerActivePlan customerPortalUrl={customerPortalUrl} />
  }

  return (
    <PageContainer>
      <PlansCards subscriptionProducts={subscriptionProducts} />
    </PageContainer>
  )
}

export { PlansSummary }
export type { BillingProductWithFeatures }

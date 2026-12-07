import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

interface BillingPlan {
  id: number
  provider_plan_id: string
  price: number
  credit_limit: number
  billing_period: string
}

interface BillingProduct {
  name: string
  hint: string | null
  plans: BillingPlan[]
}

const fetcher = () => devopnessApi.static.listStaticBillingPlansOptions()

type UseBillingPlansProps = {
  /**
   * Defines if the hook should fetch data from the API.
   *
   * @default true
   */
  shouldFetch?: boolean
  /**
   * SWR options to configure the hook's behavior.
   */
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

const useBillingPlans = ({
  shouldFetch = true,
  options = {},
}: UseBillingPlansProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(shouldFetch, 'profile/billing/plans'), fetcher, options)

  const result = (data?.data ?? []) as BillingProduct[]

  return {
    data: result,
    error: error as SdkExceptions.ErrorResponseData,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
  }
}

export { useBillingPlans }
export type { BillingProduct, BillingPlan }

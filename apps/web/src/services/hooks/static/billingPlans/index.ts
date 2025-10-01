import type { SdkExceptions } from '@devopness/sdk-js'
import { ApiResponse } from '@devopness/sdk-js'
import { ApiBaseService } from '@devopness/sdk-js/dist/services'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { handleFetchSWR } from 'src/utils/handleFetchSWR'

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

class StaticBillingPlansOptions extends ApiBaseService {
  public async getStaticBillingPlansOptions() {
    const response = await this.get<BillingProduct[]>(
      '/static/billing-plans-options'
    )

    return new ApiResponse(response)
  }
}

const billingPlansService = new StaticBillingPlansOptions()

const fetcher = () => billingPlansService.getStaticBillingPlansOptions()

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

  let result = (data as Awaited<ReturnType<typeof fetcher>>)?.data ?? []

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

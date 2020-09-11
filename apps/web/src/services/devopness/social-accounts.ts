import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  getProviderUrl: (socialAccountProviderName: string, ...others: Function[]) => handleApiResponse(
    devopnessApi.socialAccounts.getSocialAccountStatusByName(socialAccountProviderName),
    ...others
  ),
}

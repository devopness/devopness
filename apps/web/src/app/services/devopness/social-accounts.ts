import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  getProviderUrl: (socialAccountProviderName: string, ...others: any): SdkModels.SocialAccountStatus => handleApiResponse(
    devopnessApi.socialAccounts.getSocialAccountStatusByName(socialAccountProviderName),
    ...others
  ),
}

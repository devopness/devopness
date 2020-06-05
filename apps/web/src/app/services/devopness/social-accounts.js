import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  getProviderUrl: (providerId, ...others) => handleApiResponse(
    devopnessApi.socialAccounts.getSocialAccountStatusByName(providerId),
    ...others
  ),
  linkSocialProvider: (providerId, code, ...others) => handleApiResponse(
    devopnessApi.socialAccounts.addSocialAccount({ provider: providerId, callback_code: code }),
    ...others
  ),
}

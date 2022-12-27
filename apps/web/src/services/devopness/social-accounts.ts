import devopnessApi, { handleApiResponse } from './api'

export default {
  getProviderUrl: (socialAccountProviderName: string, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.socialAccounts.getSocialAccountStatus(
          socialAccountProviderName
        ),
      ...others
    ),
}

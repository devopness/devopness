import { SdkModels } from '@devopness/sdk-js'
import devopnessApi, { handleApiResponse } from './api'

export default {
  addCredential: (body: SdkModels.CredentialCreate, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.cloudProviders.addCredential(body),
      ...others,
    ),
}

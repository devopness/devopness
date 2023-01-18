import { SdkModels } from '@devopness/sdk-js'

import { Paginator } from '../types'
import devopnessApi, { handleApiResponse } from './api'

export default {
  addCredential: (
    cloudProviderCode: string,
    body: SdkModels.CredentialCloudProviderCreate,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.cloudProviderCredentials.addCloudProviderCredential(
          cloudProviderCode,
          body
        ),
      ...others
    ),

  listCredentials: (paginator: Paginator<void>, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.credentials.listCredentials(
          paginator.page,
          paginator.perPage
        ),
      ...others
    ),

  fetchCredentialById: (credentialId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.credentials.getCredential(credentialId),
      ...others
    ),

  deleteCredentialById: (credentialId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.credentials.deleteCredential(credentialId),
      ...others
    ),
}

import { SdkModels } from '@devopness/sdk-js'
import { Paginator } from '../types'
import devopnessApi, { handleApiResponse } from './api'

export default {
  addCredential: (body: SdkModels.CredentialCreate, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.cloudProviders.addCredential(body),
      ...others
    ),

  listCredentials: (paginator: Paginator<void>, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.cloudProviders.listCredentials(
          paginator.page,
          paginator.perPage
        ),
      ...others
    ),

  fetchCredentialById: (credentialId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.cloudProviders.getCredential(credentialId),
      ...others
    ),

  deleteCredentialById: (credentialId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.cloudProviders.deleteCredential(credentialId),
      ...others
    ),
}

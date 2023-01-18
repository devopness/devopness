import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchRepositories: (providerId: number, ...others: Function[]) =>
    handleApiResponse(
      () =>
        devopnessApi.sourceProviders.repositories.listSourceProviderRepositories(
          providerId
        ),
      ...others
    ),
  fetchRepository: (
    sourceProviderId: number,
    repositoryOwner: string,
    repositoryName: string,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.sourceProviders.repositories.getSourceProviderRepository(
          repositoryName,
          repositoryOwner,
          sourceProviderId
        ),
      ...others
    ),
  listSourceProviders: (...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.sourceProviders.listSourceProviders(),
      ...others
    ),
  addSourceProvider: (
    provider: SdkModels.SourceProviderName,
    callback_code: string,
    ...others: Function[]
  ) => {
    const sourceProviderCreate: SdkModels.SourceProviderCreate = {
      provider,
      callback_code,
    }

    return handleApiResponse(
      () =>
        devopnessApi.sourceProviders.addSourceProvider(sourceProviderCreate),
      ...others
    )
  },
  getSourceProvider: (sourceProviderId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.sourceProviders.getSourceProvider(sourceProviderId),
      ...others
    ),
  deleteProviderById: (sourceProviderId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.sourceProviders.deleteSourceProvider(sourceProviderId),
      ...others
    ),
}

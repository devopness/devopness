import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchRepositories: (providerId: number, ...others: any): SdkModels.Repository[] => handleApiResponse(
    devopnessApi.sourceProviders.repositories.listRepositories(providerId),
    ...others
  ),
  fetchRepository: (sourceProviderId: number, repositoryOwner: string, repositoryName: string, ...others: any): SdkModels.Repository => handleApiResponse(
    devopnessApi.sourceProviders.repositories.getRepository(sourceProviderId, repositoryOwner, repositoryName),
    ...others
  ),
  listSourceProviders: (...others: any): SdkModels.SourceProvider[] => handleApiResponse(
    devopnessApi.sourceProviders.listSourceProviders(),
    ...others
  ),
  addSourceProvider: (provider: SdkModels.SourceProviderCreateProviderEnum, callback_code: string, ...others: any): SdkModels.SourceProvider => {
    const sourceProviderCreate: SdkModels.SourceProviderCreate = { provider, callback_code }

    return handleApiResponse(
      devopnessApi.sourceProviders.addSourceProvider(sourceProviderCreate),
      ...others
    )
  },
  getSourceProvider: (sourceProviderId: number, ...others: any): SdkModels.SourceProvider => handleApiResponse(
    devopnessApi.sourceProviders.getSourceProvider(sourceProviderId),
    ...others,
  ),
  deleteProviderById: (sourceProviderId: number, ...others: any): void => handleApiResponse(
    devopnessApi.sourceProviders.deleteSourceProvider(sourceProviderId),
    ...others,
  ),
}

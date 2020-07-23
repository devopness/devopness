import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchRepositories: (providerId, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.repositories.listRepositories(providerId),
    ...others
  ),
  fetchRepository: ({ providerId, repositoryOwner, repositoryName }, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.repositories.getRepository(providerId, repositoryOwner, repositoryName),
    ...others
  ),
  listSourceProviders: (fetchProvidersDone, fetchProvidersError) => handleApiResponse(
    devopnessApi.sourceProviders.listSourceProviders(),
    fetchProvidersDone,
    fetchProvidersError
  ),
  getSourceProviderById: (sourceProviderId, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.getSourceProviderByName(sourceProviderId),
    ...others,
  ),
  deleteProviderById: (sourceProviderId, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.deleteSourceProvider(sourceProviderId),
    ...others,
  ),
}

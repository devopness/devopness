import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchRepositories: (providerName, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.repositories.getAllRepositories(providerName),
    ...others
  ),
  fetchRepository: ({ providerName, repositoryOwner, repositoryName }, ...others) => handleApiResponse(
    devopnessApi.sourceProviders.repositories.getRepository(providerName, repositoryOwner, repositoryName),
    ...others
  ),
}

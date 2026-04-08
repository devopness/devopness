import devopnessApi from 'src/services/devopness/api'
import { fetcher as fetchRepository } from 'src/services/hooks/repository'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  applicationId,
  _key,
]: [
  number,
  string?,
]) => {
  const {
    data: {
      credential,
      repository_name: repositoryName,
      repository_owner: repositoryOwner,
    },
  } = await devopnessApi.applications.getApplication(applicationId)

  if (!isDefined(credential)) {
    throw new Error('useRepositoryByApplication::fetcher: credential is null')
  }

  return fetchRepository([
    repositoryOwner,
    repositoryName,
    credential.id,
    '',
  ])
}

const useRepositoryByApplication = (
  applicationId: number | null | undefined,
  page: number | null,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { data, error } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
    () =>
      handleFetchSWR(isDefined(applicationId), [
        applicationId,
        `/applications/${applicationId}/repository`,
      ]),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
  }
}

export { useRepositoryByApplication }

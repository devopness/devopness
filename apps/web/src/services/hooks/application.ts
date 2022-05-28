import useSWR from 'swr'
import devopnessApi from '../devopness/api'
import useLocation from 'src/hooks/useLocation'

const fetcher = async (applicationId: string) =>
  devopnessApi.applications.getApplication(parseInt(applicationId))

function useApplication(applicationId?: string) {
  const { location } = useLocation()
  const contextRegex = [
    '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
  ]

  const isCurrentRoute = contextRegex.some((regex) =>
    location.pathname.match(regex)
  )

  const { data, error, mutate } = useSWR(applicationId, fetcher, {
    revalidateIfStale: isCurrentRoute,
    revalidateOnFocus: isCurrentRoute,
  })

  return {
    application: data?.data,
    isLoading: !error && !data,
    isError: error,
    mutate
  }
}

export default useApplication

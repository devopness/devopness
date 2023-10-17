import { useRoutes } from 'src/redux/routes'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

export function useIsProjectOwner() {
  const { profile, isLoading: isProfileLoading } = useProfile({
    revalidateOnFocus: true,
  })
  const { routes } = useRoutes()

  const { data: project, isLoading: isProjectLoading } = useProject(
    int(routes.params?.projectId),
    {
      revalidateOnFocus: true,
    }
  )

  const isProjectOwner =
    !!project && !!profile && project.created_by_user?.id === profile.id
  const isLoading = isProfileLoading || isProjectLoading

  return {
    data: isProjectOwner,
    isLoading,
  }
}

export default useIsProjectOwner

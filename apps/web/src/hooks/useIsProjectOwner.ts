'use client'

import { useRoutes } from 'src/context/routes.context'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

export function useIsProjectOwner() {
  const {
    profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useProfile({
    revalidateOnFocus: true,
  })
  const { routes } = useRoutes()

  const {
    data: project,
    isLoading: isProjectLoading,
    isError: isProjectError,
  } = useProject(int(routes.params?.projectId), {
    revalidateOnFocus: true,
  })

  const isError = isProfileError || isProjectError
  const isLoading = isProfileLoading || isProjectLoading
  const isProjectOwner =
    !!project && !!profile && project.created_by_user?.id === profile.id

  return {
    data: isProjectOwner,
    isLoading,
    isError,
  }
}

export default useIsProjectOwner

'use client'

import { useRoutes } from 'src/context/routes.context'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

export function useIsProjectOwner(projectId?: number) {
  const {
    profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useProfile({
    revalidateOnFocus: true,
  })

  // TODO: Get projectId from Tanstack Router params or legacy context during migration phase
  const legacyProjectId = int(useRoutes().routes.params?.projectId)
  const dynamicProjectId = projectId ?? legacyProjectId

  const {
    data: project,
    isLoading: isProjectLoading,
    isError: isProjectError,
  } = useProject(dynamicProjectId, {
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

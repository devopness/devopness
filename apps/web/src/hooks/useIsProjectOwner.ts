import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'

export function useIsProjectOwner(projectId?: number) {
  const {
    profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useProfile({
    revalidateOnFocus: true,
  })

  const {
    data: project,
    isLoading: isProjectLoading,
    isError: isProjectError,
  } = useProject(projectId, {
    revalidateOnFocus: true,
  })

  const isError = isProfileError || isProjectError
  const isLoading = isProfileLoading || isProjectLoading
  const isProjectOwner =
    !!project && !!profile && project.organization?.owner?.id === profile.id

  return {
    data: isProjectOwner,
    isLoading,
    isError,
  }
}

export default useIsProjectOwner

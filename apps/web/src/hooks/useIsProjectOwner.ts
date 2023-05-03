import { useRoutes } from 'src/redux/routes'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const useIsProjectOwner = (): boolean => {
  const { profile } = useProfile()
  const { routes } = useRoutes()

  const { project } = useProject(int(routes.params?.projectId))
  return profile?.id === project?.data.created_by_user?.id
}

export default useIsProjectOwner

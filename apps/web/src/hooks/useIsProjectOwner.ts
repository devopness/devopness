import { useMemo } from 'react'

import { useProfile } from 'src/app/redux/profile'
import { useProjects } from 'src/app/redux/projects'

const useIsProjectOwner = () => {
  const { profile } = useProfile()
  const { openedProject } = useProjects()

  return useMemo(() => {
    const projectData = openedProject.data
    const profileData = profile.data

    if (projectData !== null && profileData !== null) {
      return Boolean(profileData.id === projectData.created_by_user?.id)
    }
    return false
  }, [openedProject.data, profile.data])
}

export default useIsProjectOwner

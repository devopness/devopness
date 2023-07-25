import { useState, useEffect } from 'react'

import { useLocation } from '@reach/router'

import { useDaemons } from '../app/redux/daemons'
import { useProfile } from '../app/redux/profile'
import { useProjects } from '../app/redux/projects'
import { useEnvironments } from '../redux/environments'
import { useServers } from '../redux/servers'

export const useLoading = () => {
  const [
    loading,
    setLoading,
  ] = useState(true)
  const profile = useProfile()
  const projects = useProjects()
  const servers = useServers()
  const daemons = useDaemons()
  const location = useLocation()
  const environments = useEnvironments()

  useEffect(() => {
    const isLoading =
      Boolean(location.pathname.match(/\/projects\/[1-9]*\/$/)) &&
      (profile.profile.loading ||
        projects.loading.project ||
        projects.loading.projectsList ||
        projects.loading.projectApplication ||
        (projects.openedProject.data?.id &&
          projects.loading.projectApplication) ||
        servers.servers.loading ||
        daemons.loading ||
        environments.environments.loading)

    if (loading) {
      const startLoading = setTimeout(() => {
        setLoading(!!isLoading)
      }, 700)
      return () => {
        clearTimeout(startLoading)
      }
    } else {
      setLoading(!!isLoading)
    }
  }, [
    projects,
    profile,
    servers,
    daemons,
    environments,
  ])

  return {
    loading,
  }
}

export default useLoading

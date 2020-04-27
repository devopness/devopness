import { useState, useEffect } from 'react'
import { useLocation } from '@reach/router'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useProcesses } from 'app/redux/processes'
import { useEnvironments } from 'app/redux/environments'

export const useLoading = () => {
  const [loading, setLoading] = useState(true)
  const profile = useProfile()
  const projects = useProjects()
  const servers = useServers()
  const processes = useProcesses()
  const location = useLocation()
  const environments = useEnvironments()

  useEffect(() => {
    const isLoading = Boolean(location.pathname.match(/\/projects\/[1-9]*\/$/)) &&
    (
      profile.profile.loading ||
      projects.loading.project ||
      projects.loading.projectsList ||
      projects.loading.projectApplication ||
      (projects.openedProject.id && projects.loading.projectApplication) ||
      servers.servers.loading ||
      processes.loading ||
      environments.environments.loading
    )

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
    processes,
    environments
  ])

  return (
    {
      loading
    }
  )
}

export default useLoading

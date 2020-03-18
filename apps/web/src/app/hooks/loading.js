import { useState, useEffect } from 'react'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useProcesses } from 'app/redux/processes'
import { useApplications } from 'app/redux/applications'

export const useLoading = () => {
  const [loading, setLoading] = useState(true)
  const profile = useProfile()
  const projects = useProjects()
  const servers = useServers()
  const processes = useProcesses()
  const applications = useApplications()

  useEffect(() => {
    const isLoading = (
      profile.profile.loading ||
      projects.loading.project ||
      projects.loading.projectsList ||
      projects.loading.projectApplication ||
      applications.applications.loading ||
      (projects.openedProject.id && projects.loading.projectApplication) ||
      servers.servers.loading ||
      processes.loading
    )
    console.table([
      projects.loading.projectsList,
      projects.loading.projectApplication,
      profile.profile.loading,
      projects.openedProject.id, projects.loading.projectApplication,
      servers.servers.loading,
      processes.loading
    ])

    if (loading) {
      const startLoading = setTimeout(() => {
        setLoading(!!isLoading)
      }, 500)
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
  ])

  return (
    {
      loading
    }
  )
}

export default useLoading

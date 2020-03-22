import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useParams } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useProcesses } from 'app/redux/processes'
import { useServers } from 'app/redux/servers'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useApplications } from 'app/redux/applications'
import { useNetwork } from 'app/redux/network'
import { useTasks } from 'app/redux/tasks'

const ProjectsWrapper = ({ children, components }) => {
  const { setSSHKeys } = useSSHKeys()
  const { setNetworkRules } = useNetwork()
  const { setServers } = useServers()
  const { setApplications } = useApplications()
  const { setProcesses } = useProcesses()
  const { setTasks } = useTasks()
  const { projectsList, fetchProject, openedProject } = useProjects()
  const params = useParams()

  const Components = components

  useEffect(() => {
    if (params && params.projectId && projectsList && !openedProject.name) {
      fetchProject(params.projectId)
    }
  }, [projectsList])

  useEffect(() => {
    openedProject.ssh_keys && openedProject.ssh_keys.length > 0 &&
      setSSHKeys(openedProject.ssh_keys)

    openedProject.applications && openedProject.applications.length > 0 &&
      setApplications(openedProject.applications)

    openedProject.processes && openedProject.processes.length > 0 &&
      setProcesses(openedProject.processes)

    openedProject.tasks && openedProject.tasks.length > 0 &&
      setTasks(openedProject.tasks)

    openedProject.id && openedProject.servers.length > 0 &&
      setServers(openedProject.servers)

    openedProject.id && openedProject.network_rules.length > 0 &&
      setNetworkRules(openedProject.network_rules)
  }, [openedProject])

  if (!children) {
    return (
      <Components path='/' />
    )
  }
  return children
}

ProjectsWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default ProjectsWrapper

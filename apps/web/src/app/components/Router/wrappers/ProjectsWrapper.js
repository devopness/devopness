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
  const { fetchNetworkRulesByProjectId, network } = useNetwork()
  const { fetchServersByProjectId, servers } = useServers()
  const { setApplications } = useApplications()
  const { setProcesses } = useProcesses()
  const { setTasks } = useTasks()
  const { projectsList, fetchProject, openedProject } = useProjects()
  const params = useParams()

  const Components = components

  useEffect(() => {
    if (params && params.projectId && projectsList && !openedProject.name) {
      // set openedProject by URL
      console.log('openedProject')
      console.log(openedProject)

      fetchProject(params.projectId)
    }
  }, [projectsList])

  useEffect(() => {
    if (openedProject.ssh_keys && openedProject.ssh_keys.length > 0) {
      setSSHKeys(openedProject.ssh_keys)
    }
  }, [openedProject.ssh_keys])

  useEffect(() => {
    if (openedProject.applications && openedProject.applications.length > 0) {
      setApplications(openedProject.applications)
    }
  }, [openedProject.applications])

  useEffect(() => {
    if (openedProject.processes && openedProject.processes.length > 0) {
      setProcesses(openedProject.processes)
    }
  }, [openedProject.processes])

  useEffect(() => {
    if (openedProject.tasks && openedProject.tasks.length > 0) {
      setTasks(openedProject.tasks)
    }
  }, [openedProject.tasks])

  useEffect(() => {
    if (openedProject.id && !network.data) {
      fetchNetworkRulesByProjectId()
    }
  }, [openedProject.id])

  useEffect(() => {
    if (openedProject.id && !servers.data) {
      fetchServersByProjectId(openedProject.id)
    }
  }, [openedProject.id])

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

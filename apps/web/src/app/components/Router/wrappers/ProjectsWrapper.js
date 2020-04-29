import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useProcesses } from 'app/redux/processes'
import { useEnvironments } from 'app/redux/environments'
import { useServers } from 'app/redux/servers'
import { useDeployments } from 'app/redux/deployments'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useApplications } from 'app/redux/applications'
import { useNetwork } from 'app/redux/network'
import { useTasks } from 'app/redux/tasks'

const ProjectsWrapper = ({ children, components }) => {
  const params = useParams()

  const {
    fetchProject,
    openedProject,
    resetCurrentProject,
    success,
    loading
  } = useProjects()

  useEffect(() => {
    if (params?.projectId) {
      if (
        !loading.project &&
        openedProject?.id &&
        parseInt(params.projectId) !== openedProject.id
      ) {
        resetCurrentProject()
      } else {
        !loading.project &&
          !openedProject.id &&
          fetchProject(params.projectId)
      }
    }
  }, [openedProject, params?.projectId])

  const { setSSHKeys } = useSSHKeys()
  const { setNetworkRules } = useNetwork()
  const { fetchDeploymentsByProjectId, resetProjectDeployments } = useDeployments()
  const { setEnvironments } = useEnvironments()
  const { setServers } = useServers()
  const { setApplications } = useApplications()
  const { setProcesses } = useProcesses()
  const { setTasks } = useTasks()
  const Components = components

  if (params && params.projectId && isNaN(params.projectId)) {
    navigate('/404')
  }

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (success.project) {
        if ((parseInt(params.projectId) === openedProject.id)) {
          const { href } = window.location
          resetProjectDeployments()
          openedProject.ssh_keys && setSSHKeys(openedProject.ssh_keys)
          openedProject.applications && setApplications(openedProject.applications)
          openedProject.processes && setProcesses(openedProject.processes)
          openedProject.tasks && setTasks(openedProject.tasks)
          openedProject.id && setEnvironments(openedProject.environments)
          openedProject.id && setServers(openedProject.servers)
          openedProject.id && setNetworkRules(openedProject.network_rules)
          href.match('projects/[0-9]+/$') && openedProject.id && fetchDeploymentsByProjectId()
        }
      } else {
        resetProjectDeployments()
        !loading.project && fetchProject(params.projectId)
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [success.project])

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

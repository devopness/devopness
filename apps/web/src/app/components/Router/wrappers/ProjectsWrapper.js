import React, { useEffect, useMemo } from 'react'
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

  const { fetchProject, openedProject, resetCurrentProject } = useProjects()

  useMemo(() => {
    if (params?.projectId && openedProject?.id && parseInt(params.projectId) !== openedProject.id) {
      resetCurrentProject()
    }
  }, [openedProject, params?.projectId])

  const { setSSHKeys } = useSSHKeys()
  const { setNetworkRules } = useNetwork()
  const { fetchDeploymentsByProjectId } = useDeployments()
  const { setEnvironments } = useEnvironments()
  const { setServers } = useServers()
  const { setApplications } = useApplications()
  const { setProcesses } = useProcesses()
  const { setTasks } = useTasks()
  const Components = components

  useEffect(() => {
    if (params && params.projectId) {
      fetchProject(params.projectId)
    }
  }, [params.projectId])

  if (params && params.projectId && isNaN(params.projectId)) {
    navigate('/404')
  }

  useEffect(() => {
    const isProjectSummary = Boolean(location.pathname.match(/\/projects\/[1-9]*\/$/))
    const debouncer = setTimeout(() => {
      openedProject.ssh_keys && setSSHKeys(openedProject.ssh_keys)
      openedProject.applications && setApplications(openedProject.applications)
      openedProject.processes && setProcesses(openedProject.processes)
      openedProject.tasks && setTasks(openedProject.tasks)
      openedProject.id && setEnvironments(openedProject.environments)
      openedProject.id && setServers(openedProject.servers)
      openedProject.id && setNetworkRules(openedProject.network_rules)
      openedProject.id && isProjectSummary && fetchDeploymentsByProjectId()
    }, 500)
    return () => {
      clearTimeout(debouncer)
    }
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

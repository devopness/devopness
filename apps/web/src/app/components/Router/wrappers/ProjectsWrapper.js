import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate, useParams } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'
import { useRoutes } from 'app/redux/routes'
import { useServers } from '../../../../redux/servers'
import { useNetwork } from 'app/redux/network'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useProjects } from 'app/redux/projects'
import { useDaemons } from 'app/redux/daemons'
import { useEnvironments } from 'app/redux/environments'
import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'
import { useServices } from '../../../../redux/services'

const ProjectsWrapper = ({ children, components }) => {
  const params = useParams()
  const { routes } = useRoutes()

  const {
    fetchProject,
    openedProject,
    resetCurrentProject,
    success,
  } = useProjects()

  useEffect(() => {
    if (parseInt(params?.projectId) !== openedProject?.id) {
      resetCurrentProject()
      resetProjectDeployments()
    }

    const debouncer = setTimeout(() => {
      params?.projectId && fetchProject(params.projectId)
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [routes?.path])

  const { setSSHKeys } = useSSHKeys()
  const { setNetworkRules } = useNetwork()
  const { fetchDeploymentsByProjectId, resetProjectDeployments } = useDeployments()
  const { setEnvironments } = useEnvironments()
  const { setServers } = useServers()
  const { setApplications } = useApplications()
  const { setDaemons } = useDaemons()
  const { setCronJobs } = useCronJobs()
  const { setServices } = useServices()
  const Components = components

  if (params && params.projectId && isNaN(params.projectId)) {
    navigate('/404')
  }
  useEffect(() => {
    resetProjectDeployments()
  }, [])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (success.project) {
        const { href } = window.location
        if (href.match('projects/[0-9]+/$')) {
          openedProject?.servers?.length < 1 && navigate(`/projects/${openedProject?.id}/servers/add/`)
          openedProject.ssh_keys && setSSHKeys(openedProject.ssh_keys)
          openedProject.applications && setApplications(openedProject.applications)
          openedProject.daemons && setDaemons(openedProject.daemons)
          openedProject.cron_jobs && setCronJobs(openedProject.cron_jobs)
          openedProject.environments && setEnvironments(openedProject.environments)
          openedProject.id && setServers(openedProject.servers)
          openedProject.id && setNetworkRules(openedProject.network_rules)
          openedProject.id && setServices(openedProject.services)
          href.match('projects/[0-9]+/$') &&
            openedProject.id &&
            fetchDeploymentsByProjectId()
        }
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

import React, { useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate, useParams } from '@reach/router'

import { useRoutes } from 'app/redux/routes'
import { useCronJobs } from 'app/redux/cron-jobs'
import { useNetwork } from 'app/redux/network'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useProjects } from 'app/redux/projects'
import { useDaemons } from 'app/redux/daemons'
import { useEnvironments } from 'app/redux/environments'
import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'

import { useServers } from '../../../../redux/servers'
import { useServices } from '../../../../redux/services'

const ProjectsWrapper = ({ components: Components, children }) => {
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

  if (params && params.projectId && isNaN(params.projectId)) {
    navigate('/404')
  }

  const handleLoadProjectData = useCallback(() => {
    if (window.location.href.match('projects/[0-9]+/$')) {
      if (openedProject.servers?.length === 0) {
        navigate(`/projects/${openedProject.id}/servers/add/`)
      } else {
        setSSHKeys(openedProject.ssh_keys)
        setApplications(openedProject.applications)
        setDaemons(openedProject.daemons)
        setCronJobs(openedProject.cron_jobs)
        setEnvironments(openedProject.environments)
        setServers(openedProject.servers)
        setNetworkRules(openedProject.network_rules)
        setServices(openedProject.services)

        fetchDeploymentsByProjectId()
      }
    }
  }, [openedProject])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (success.project && openedProject?.id) {
        handleLoadProjectData()
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [success.project])

  useEffect(() => {
    resetProjectDeployments()
  }, [])

  if (!children) {
    return (<Components path='/' />)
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

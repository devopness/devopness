import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useEnvironments } from '../../redux/environments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedEnvironmentWrapperProps {
  projectId: number;
  environmentId: number;
}

const OpenedEnvironmentWrapper = ({ children, projectId, environmentId }: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const {
    openedEnvironment,
    fetchEnvironmentById,
    resetEnvironmentData
  } = useEnvironments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironment() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else {
      const pathEnvironmentContext = `/environments/${environmentId}`
      const isEnvironmentContext = hookLocation.location.href.includes(pathEnvironmentContext)
      if (isEnvironmentContext) {
        fetchEnvironmentById(environmentId)
      }
    }

    return function cleanupEnvironment() {
      resetEnvironmentData()
    }
  }, [hookLocation, environmentId])

  useEffect(() => {
    const pathToEnvironmentEdit = `/projects/${projectId}/environments/${environmentId}/edit`
    const isEnvironmentEdit = hookLocation.location.href.includes(pathToEnvironmentEdit)

    if ((!isEnvironmentEdit) && openedEnvironment.data !== null) {
      const { servers } = openedEnvironment.data

      if (Array.isArray(servers) && servers.length === 0) {
        const pathAddServer = `/projects/${projectId}/environments/${environmentId}/servers/add/`

        if (!location.href.includes(pathAddServer)) {
          navigate(pathAddServer)
        }
      }
    }
  }, [openedEnvironment.data])

  if (openedEnvironment.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedEnvironmentWrapper

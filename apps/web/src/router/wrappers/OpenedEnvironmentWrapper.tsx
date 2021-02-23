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
    if (!environmentId || isNaN(environmentId)) {
      navigate('/404')
    } else {
      fetchEnvironmentById(environmentId)
    }

    return function cleanupEnvironment() {
      resetEnvironmentData()
    }
  }, [hookLocation, environmentId])

  useEffect(() => {
    if (openedEnvironment.data !== null) {
      const { servers } = openedEnvironment.data

      if (Array.isArray(servers) && servers.length === 0) {
        const pathAddServer = `/projects/${projectId}/environments/${environmentId}/servers/add/`

        if (!location.href.includes(pathAddServer)) {
          navigate(pathAddServer)
        }
      }
    }
  }, [openedEnvironment.data])

  if (openedEnvironment.data === null && openedEnvironment.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedEnvironmentWrapper

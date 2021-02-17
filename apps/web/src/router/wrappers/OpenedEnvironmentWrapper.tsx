import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useEnvironments } from '../../redux/environments'

interface OpenedEnvironmentWrapperProps {
  environmentId: number
}

const OpenedEnvironmentWrapper = ({ children, environmentId }: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const { openedEnvironment, fetchEnvironmentById, resetEnvironmentData } = useEnvironments()

  useEffect(function loadEnvironment() {
    if (!environmentId || isNaN(environmentId)) {
      navigate('/404')
    } else {
      fetchEnvironmentById(environmentId)
    }

    return function cleanupEnvironment() {
      resetEnvironmentData()
    }
  }, [environmentId])

  if (openedEnvironment.data === null && openedEnvironment.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedEnvironmentWrapper

import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useEnvironments } from '../../redux/environments'

interface OpenedEnvironmentWrapperProps {
  environmentId: number
 }

const OpenedEnvironmentWrapper = ({ children, environmentId }: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const { openedEnvironment, fetchEnvironmentsById, resetEnvironmentData } = useEnvironments()

  useEffect(function loadDeployment () {
    // TODO: check if openedDeployment it's not the current opened deploy, so we don't fetch it again
    if (!environmentId || isNaN(environmentId)) {
      navigate('/404')
    } else {
      fetchEnvironmentsById(environmentId)
    }

    return function cleanupDeployment () {
      resetEnvironmentData()
    }
  }, [environmentId])

  if (openedEnvironment.data === null && openedEnvironment.loading) {
    return (<Loader />)
  }

  return children
}

export default OpenedEnvironmentWrapper

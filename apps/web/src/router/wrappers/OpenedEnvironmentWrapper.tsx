import React, { PropsWithChildren, useEffect } from 'react'
import { navigate, useParams } from '@reach/router'

import OpenedProjectWrapper from '../../app/components/Router/wrappers/OpenedProjectWrapper'
import Loader from '../../app/components/core/Loader'

import { useEnvironments } from '../../redux/environments'

interface OpenedEnvironmentWrapperProps { }

const OpenedEnvironmentWrapper = (props: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const params = useParams()

  const { openedEnvironment, fetchEnvironmentsById } = useEnvironments()

  if (isNaN(params?.environmentId)) {
    navigate('/404/')
  }

  useEffect(() => {
    if (params?.environmentId) {
      fetchEnvironmentsById(params?.environmentId)
    }
  }, [params?.environmentId])

  if (openedEnvironment.data === null && openedEnvironment.loading) {
    return (<Loader />)
  }

  return (
    <OpenedProjectWrapper>
      {props.children}
    </OpenedProjectWrapper>
  )
}

export default OpenedEnvironmentWrapper

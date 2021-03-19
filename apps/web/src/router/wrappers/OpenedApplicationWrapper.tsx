import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useApplications } from 'src/app/redux/applications'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedApplicationWrapperProps {
  applicationId: string;
}

const OpenedApplicationWrapper = ({ children, applicationId }: PropsWithChildren<OpenedApplicationWrapperProps>) => {
  const {
    openedApplication,
    fetchApplicationById,
    resetOpenedApplication
  } = useApplications()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplication() {
    if (!applicationId) {
      navigate('/404')
    } else if (openedApplication.data === null) {
      fetchApplicationById(Number(applicationId))
    }
    return function cleanupApplication() {
      resetOpenedApplication()
    }
  }, [hookLocation, applicationId])

  if (openedApplication.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedApplicationWrapper

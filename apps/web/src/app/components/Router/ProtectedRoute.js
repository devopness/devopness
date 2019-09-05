import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'
import Onboarding from 'app/components/Onboarding'
import Loader from 'app/components/core/Loader'

import useAuth from 'app/redux/auth'
import useProjects from 'app/redux/projects'
import useOnboarding from 'app/redux/onboarding'
import { useWrappers } from 'app/helpers/redux'

const ProtectedRoute = ({
  auth,
  projects,
  onboarding,
  path,
  authPath,
  ...restProps
}) => {
  const { isLogged } = auth
  const { projectsList } = projects

  useEffect(() => {
    projects.fetchProjectsList()
  }, [])

  useEffect(() => {
    projectsList &&
    projectsList.length &&
    onboarding.setOnboardingFinished()
  }, [projectsList])

  if (!isLogged) {
    return <Redirect to={authPath} />
  }

  if (projects.loading.projectsList) {
    return <Loader />
  }

  return (
    <PrivatePageTemplate>
      {!onboarding.isFinished && <Onboarding />}
      <Route {...restProps} path={path} />
    </PrivatePageTemplate>
  )
}

ProtectedRoute.propTypes = {
  authPath: PropTypes.string,
  path: PropTypes.string.isRequired,
  auth: PropTypes.object.isRequired,
  projects: PropTypes.object.isRequired,
  onboarding: PropTypes.object.isRequired,
}

ProtectedRoute.defaultProps = {
  authPath: '/login',
}

export default useWrappers(
  useAuth,
  useProjects,
  useOnboarding,
)(ProtectedRoute)

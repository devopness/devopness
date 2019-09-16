import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'
import Onboarding from 'app/components/Onboarding'
import Loader from 'app/components/core/Loader'

import useAuth from 'app/redux/auth'
import useProjects from 'app/redux/projects'
import useProfile from 'app/redux/profile'
import { useWrappers } from 'app/helpers/redux'

const ProtectedRoute = ({
  auth,
  projects,
  profile,
  path,
  authPath,
  ...restProps
}) => {
  if (!auth.isLogged) {
    return <Redirect to={authPath} />
  }

  useEffect(() => {
    projects.fetchProjectsList()
    profile.fetchProfile()
  }, [])

  // Update onboarding state when profile data arrives
  useEffect(() => {
    profile.profile.data && profile.profile.data.id &&
    profile.checkOnboardingFinished()
  }, [profile.profile.data])

  // finish onboarding state when has at least one project
  useEffect(() => {
    projects.projectsList && projects.projectsList.length &&
    profile.setOnboardingFinished()
  }, [projects.projectsList])

  if (projects.loading.projectsList || profile.profile.loading) {
    return <Loader />
  }

  return (
    <PrivatePageTemplate>
      {!profile.onboardingIsFinished && <Onboarding />}
      <Route {...restProps} path={path} />
    </PrivatePageTemplate>
  )
}

ProtectedRoute.propTypes = {
  authPath: PropTypes.string,
  path: PropTypes.string.isRequired,
  auth: PropTypes.object.isRequired,
  projects: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired,
}

ProtectedRoute.defaultProps = {
  authPath: '/login',
}

export default useWrappers(
  useAuth,
  useProjects,
  useProfile,
)(ProtectedRoute)

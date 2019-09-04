import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'

import useAuth from 'app/redux/auth'
import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'

const ProtectedRoute = ({
  auth,
  projects,
  path,
  authPath,
  ...restProps
}) => {
  const { isLogged } = auth
  const { projectsList, fetchProjectsList } = projects
  if (!isLogged) {
    return <Redirect to={authPath} />
  }

  useEffect(() => {
    if (!projectsList) {
      fetchProjectsList()
    } else if (!projectsList.length) {
      alert('Start Onborading')
    }
  }, [projectsList])

  return (
    <PrivatePageTemplate>
      <Route {...restProps} path={path} />
    </PrivatePageTemplate>
  )
}

ProtectedRoute.propTypes = {
  authPath: PropTypes.string,
  path: PropTypes.string.isRequired,
  auth: PropTypes.object.isRequired,
  projects: PropTypes.object.isRequired,
}

ProtectedRoute.defaultProps = {
  authPath: '/login',
}

export default useWrappers(
  useAuth,
  useProjects,
)(ProtectedRoute)

import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'

import useAuth from 'app/redux/auth'
import useProjects from 'app/redux/projects'
import { useWrappers } from 'app/helpers/redux'

const ProtectedRoute = ({
  isLogged,
  path,
  authPath,
  fetchProjectsList,
  projectsList,
  loading,
  ...restProps
}) => {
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
  isLogged: PropTypes.bool,
  path: PropTypes.string.isRequired,
  fetchProjectsList: PropTypes.func.isRequired,
  projectsList: PropTypes.array,
  loading: PropTypes.shape({
    projectsList: PropTypes.bool,
  }),
}

ProtectedRoute.defaultProps = {
  authPath: '/login',
}

export default useWrappers(
  useAuth,
  useProjects,
)(ProtectedRoute)

import React from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import useAuth from 'app/redux/auth'

const PublicRoute = ({ auth, path, homePath, ...restProps }) =>
  auth.isLogged
    ? <Redirect to={homePath} />
    : <Route {...restProps} path={path} />

PublicRoute.propTypes = {
  homePath: PropTypes.string,
  auth: PropTypes.object.isRequired,
  path: PropTypes.string.isRequired,
}

PublicRoute.defaultProps = {
  homePath: '/dashboard',
}

export default useAuth(PublicRoute)

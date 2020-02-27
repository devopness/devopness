import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useAuth } from 'app/redux/auth'

const PublicRoute = ({
  path,
  homePath,
  children,
  ...restProps
}) => {
  const { isLogged } = useAuth()

  if (isLogged) navigate(homePath)

  return (<>{children}</>)
}

PublicRoute.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
  ]).isRequired,
  homePath: PropTypes.string,
  path: PropTypes.string.isRequired,
}

PublicRoute.defaultProps = {
  homePath: '/projects',
}

export default PublicRoute

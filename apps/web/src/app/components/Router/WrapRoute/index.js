import React from 'react'
import PropTypes from 'prop-types'

const WrapRoute = ({ children }) => {
  return (
    <div>
      {children}
    </div>
  )
}

WrapRoute.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
  ]).isRequired,

}

export default WrapRoute

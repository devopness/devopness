import React from 'react'
import PropTypes from 'prop-types'

import Typography from '@material-ui/core/Typography'

const Text = ({ className, children, variant }) => (
  <Typography className={`translate ${className}`} variant={variant !== 'span' ? variant : null}>
    {children}
  </Typography>
)

Text.propTypes = {
  variant: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
    PropTypes.array,
    PropTypes.object,
  ]).isRequired,
  className: PropTypes.string.isRequired,
}

export default Text

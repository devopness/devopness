import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

import coloredLogo from 'assets/images/logo_devopness_alfa.png'
import whiteLogo from 'assets/images/logo_devopness_beta.png'
import { mediaQueryUpTo } from 'src/helpers/theme'

const variants = {
  white: whiteLogo,
  colored: coloredLogo,
}

const Logo = ({ variant, ...otherProps }) => (
  <img
    src={variants[variant]}
    alt='devopness'
    {...otherProps}
  />
)

Logo.propTypes = {
  variant: PropTypes.oneOf(Object.keys(variants)),
  height: PropTypes.string,
}

Logo.defaultProps = {
  variant: 'colored',
  height: '100%',
}

export default styled(Logo)`
  height : ${props => props.height || 'auto'}
  ${mediaQueryUpTo('xSmall', `max-width: 140px;`)}
`

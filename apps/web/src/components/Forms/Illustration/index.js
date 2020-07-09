import React from 'react'
import PropTypes from 'prop-types'

import {
  Wrapper,
  WrapperContainer
} from './styled'

const Illustration = ({ children }) => (<Wrapper>
  <WrapperContainer>
    {children}
  </WrapperContainer>
</Wrapper>)

Illustration.propTypes = {
  children: PropTypes.any
}

export default Illustration

import React from 'react'
import PropTypes from 'prop-types'

import {
  Container,
  WrapperContent,
} from './styled'

const ContainerComponent = ({ children, ...restProps }) => (<React.Fragment>
  <Container {...restProps}>
    <WrapperContent {...restProps}>
      {children}
    </WrapperContent>
  </Container>
</React.Fragment>)

ContainerComponent.propTypes = {
  children: PropTypes.any,
  styles: PropTypes.object
}

export default ContainerComponent

import React from 'react'
import PropTypes from 'prop-types'

import {
  Container,
  WrapperContent,
} from './styled'

const ContainerComponent = ({ children, noTopMargin, ...restProps }) => (<React.Fragment>
  <Container noTopMargin={noTopMargin} >
    <WrapperContent {...restProps}>
      {children}
    </WrapperContent>
  </Container>
</React.Fragment>)

ContainerComponent.defaultProps = {
  styles: {},
  noTopMargin: false,
}

ContainerComponent.propTypes = {
  children: PropTypes.any,
  styles: PropTypes.object,
  noTopMargin: PropTypes.bool,
}

export default ContainerComponent

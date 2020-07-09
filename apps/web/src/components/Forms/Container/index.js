import React from 'react'
import PropTypes from 'prop-types'

import {
  Container,
  WrapperContent,
} from './styled'

const ContainerComponent = ({ children, noTopMargin, noLine, ...restProps }) => (<React.Fragment>
  <Container noTopMargin={noTopMargin} noLine={noLine}>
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
  noLine: PropTypes.bool,
}

export default ContainerComponent

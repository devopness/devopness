import React from 'react'
import PropTypes from 'prop-types'
import { Container, CloseContainer, Content } from './styled'
import Close from 'app/components/core/icons/Close'

const Hide = ({ open, close, children }) => {
  return (
    <Container open={open}>
      <Content>
        <CloseContainer onClick={close}>
          <Close />
        </CloseContainer>
        {children}
      </Content>
    </Container>
  )
}

Hide.propTypes = {
  open: PropTypes.boolean,
  close: PropTypes.func,
  children: PropTypes.node,

}

export default Hide

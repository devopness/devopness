import React from 'react'
import PropTypes from 'prop-types'
import {
  Container,
  FormContainer,
  Content,
} from './styled'

const FormLayout = ({ children }) => {
  return (
    <Container>
      <FormContainer>
        <Content>
          {children}
        </Content>
      </FormContainer>
    </Container>
  )
}

FormLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.string.isRequired,
    PropTypes.object.isRequired,
    PropTypes.array.isRequired,
    PropTypes.node.isRequired,
  ]).isRequired,
}

export default FormLayout

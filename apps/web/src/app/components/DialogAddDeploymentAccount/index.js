import React from 'react'
import PropTypes from 'prop-types'

import { Text, Container } from './styled'
import Form from './Form'

const DialogContainer = (props) => {
  const { handleReturn } = props

  return (
    <Container>
      <Text color='secondary' variant='h5'>
        Set your GitHub Project
      </Text>
      <Form handleReturn={handleReturn} />
    </Container>
  )
}

DialogContainer.propTypes = {
  handleReturn: PropTypes.func.isRequired,
}
export default DialogContainer

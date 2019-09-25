import React from 'react'
import PropTypes from 'prop-types'

import { Text, Container } from './styled'
import Form from './Form'

const DeploymentsAddAccountForm = (props) => {
  return (
    <Container>
      <Text color='secondary' variant='h5'>
        Set your GitHub Project
      </Text>
      <Form {...props} />
    </Container>
  )
}

DeploymentsAddAccountForm.propTypes = {
  onConfirmClick: PropTypes.func.isRequired,
}
export default DeploymentsAddAccountForm

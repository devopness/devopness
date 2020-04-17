import React from 'react'
import PropTypes from 'prop-types'

import SSHKeysTable from './SSHKeysTable'

import { Container } from './styled'

const SSHKeySummary = ({ className }) => {
  return (
    <Container>
      <SSHKeysTable />
    </Container>
  )
}

SSHKeySummary.propTypes = {
  className: PropTypes.string.isRequired,
}

export default SSHKeySummary

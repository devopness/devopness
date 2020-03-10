import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import Button from 'app/components/core/Button'

import {
  Container,
  Title,
  SummaryHeader,
} from './styled'

const Applications = ({ children, header }) => {
  return (
    <Container>
      {
        header &&
        <SummaryHeader>
          {header}
        </SummaryHeader>
      }

      {children}
    </Container>
  )
}

Applications.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]).isRequired,
  header: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]),
}

Applications.defaultProps = {
  header: (
    <>
      <Title>
        Summary
      </Title>

      <Button onClick={() => navigate('new/')} small >
        Create
      </Button>
    </>
  )
}

export default Applications

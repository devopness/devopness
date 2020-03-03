import React from 'react'
import PropTypes from 'prop-types'
import { Link } from '@reach/router'
import Button from 'app/components/core/Button'

import {
  Container,
  Title,
  SummaryHeader,
} from './styled'

const Applications = ({ children }) => {
  return (
    <Container>
      <SummaryHeader>
        <Title>
          Summary
        </Title>

        <Link to={`${location.pathname}/new`}>
          <Button small >
            Create
          </Button>
        </Link>

      </SummaryHeader>
      {children}
    </Container>
  )
}

Applications.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]).isRequired,
}

export default Applications

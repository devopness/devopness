import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import Button from 'app/components/core/Button'

import {
  Container,
  Title,
  SummaryHeader,
} from './styled'

const TableLayout = ({ children, header }) => {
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

TableLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]).isRequired,
  header: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]),
}

TableLayout.defaultProps = {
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

export default TableLayout

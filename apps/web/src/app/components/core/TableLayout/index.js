import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import Button from 'app/components/core/Button'

import {
  Container,
  Title,
  SummaryHeader,
} from './styled'

const TableLayout = ({ children, header, title }) => {
  return (
    <Container>
      {
        header &&
        <SummaryHeader>
          <Title>
            {title}
          </Title>
          {header}
        </SummaryHeader>
      }

      {children}
    </Container>
  )
}

TableLayout.propTypes = {
  title: PropTypes.string,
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

    <Button onClick={() => navigate('new/')} small >
      Create
    </Button>

  )
}

export default TableLayout

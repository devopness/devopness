import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import Button from 'app/components/core/Button'

import {
  Container,
} from './styled'

const TableLayout = ({ children, header, title }) => {
  return (
    <Container>
      {children}
    </Container>
  )
}

TableLayout.propTypes = {
  title: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]),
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

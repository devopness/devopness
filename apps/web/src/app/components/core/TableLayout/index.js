import React from 'react'
import PropTypes from 'prop-types'

import {
  Container,
} from './styled'

const TableLayout = (props) => (
  <Container>
    {props.children}
  </Container>
)

TableLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.Node,
    PropTypes.array,
  ]),
}

export default TableLayout

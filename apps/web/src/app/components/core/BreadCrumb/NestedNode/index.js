import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import ellipses from 'assets/images/ellipeses.png'

import Dropdown, { Variation } from '../../../../../components/Dropdown'

import { Container, NodeContent } from './styled'

const Node = ({ node, list, total, index, stroke }) => {
  const options = React.useCallback(list.map(item => ({
    ...item,
    onClick: () => {
      navigate(item.link)
    }
  })), [list])

  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
      stroke={stroke}
    >
      {
        <Dropdown
          id='breadcrumb-dropdown'
          items={options}
          variation={Variation.ClickableContainer}
          content={
            <NodeContent z={total - index}>
              {<img src={ellipses} />}
            </NodeContent>
          }
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
        />
      }
    </Container>
  )
}

Node.propTypes = {
  node: PropTypes.object,
  index: PropTypes.number,
  total: PropTypes.number,
  list: PropTypes.array,
  stroke: PropTypes.string,
}

export default React.memo(Node)

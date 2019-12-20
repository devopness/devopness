import React from 'react'

import PropTypes from 'prop-types'

import {
  Container,
  NodeContent,
  IconContainer,
  NodeIcon,
  Text,
} from './styled'

const Node = ({ node, total, index }) => {
  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
    >
      <NodeContent z={total - index} imagePath={node.imagePath} >
        {
          node.imagePath &&
          <IconContainer>
            <NodeIcon imagePath={node.imagePath} />
          </IconContainer>
        }
        <Text>
          {node.label}
        </Text>
      </NodeContent>
    </Container>
  )
}

Node.propTypes = {
  node: PropTypes.object,
  index: PropTypes.number,
  total: PropTypes.number,
}

export default Node

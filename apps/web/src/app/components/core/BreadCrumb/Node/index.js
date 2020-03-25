import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import {
  Container,
  NodeContent,
  IconContainer,
  NodeIcon,
  Text,
} from './styled'

const Node = ({ node, total, index, link }) => {
  console.log(node)

  const handleClick = () => {
    navigate(link)
  }
  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
      onClick={handleClick}
    >

      <NodeContent z={total - index} imagePath={node.imagePath} >
        {
          node.imagePath &&
          <IconContainer>
            <NodeIcon imagePath={node.imagePath} />
          </IconContainer>
        }
        <Text>
          {node.label.length >= 20
            ? `${node.label.slice(0, 20)}...`
            : node.label}
        </Text>
      </NodeContent>

    </Container>
  )
}

Node.propTypes = {
  node: PropTypes.object,
  index: PropTypes.number,
  total: PropTypes.number,
  link: PropTypes.string.isRequired,
}

export default Node

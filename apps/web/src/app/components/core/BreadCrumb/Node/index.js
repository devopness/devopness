import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

import {
  Container,
  NodeContent,
  IconContainer,
  NodeIcon,
  Text,
} from './styled'

const Node = ({ node, total, index, link }) => {
  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
    >
      <Link to={link}>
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
      </Link>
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

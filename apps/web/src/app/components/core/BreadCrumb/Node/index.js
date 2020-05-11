import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import iconLoader from 'app/helpers/iconLoader'
import {
  Container,
  NodeContent,
  IconContainer,
  Text,
  LogoContainer,
} from './styled'

const Node = ({ node, total, index, link, currentRoute, stroke }) => {
  const handleClick = () => {
    navigate(link)
  }

  return (
    <Container
      color={currentRoute}
      stroke={stroke}
      last={total - 1 === index}
      zIndex={total - index}
      key={node.label + index}
      onClick={handleClick}
    >
      <NodeContent zIndex={total - index}>
        {
          node.icon &&
          <LogoContainer>
            <IconContainer color={currentRoute} stroke={stroke}>
              {iconLoader(node.icon)}
            </IconContainer>
          </LogoContainer>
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
  link: PropTypes.string,
  currentRoute: PropTypes.string,
  stroke: PropTypes.string,
}

export default Node

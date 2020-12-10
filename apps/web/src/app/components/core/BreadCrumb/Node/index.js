import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import Tooltip from 'app/components/core/Tooltip'

import iconLoader from '../../../../../helpers/iconLoader'
import {
  Container,
  NodeContent,
  IconContainer,
  Text,
  LogoContainer,
} from './styled'

const Node = ({ node, total, index, link, stroke }) => {
  const handleClick = () => {
    navigate(link)
  }

  const setTooltipOfText = value => (<Tooltip title={value} onlyWithEllipsisPoints >{value}</Tooltip>)

  return (
    <Container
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
            <IconContainer stroke={stroke}>
              {iconLoader(node.icon)}
            </IconContainer>
          </LogoContainer>
        }
        <Text className='translate'>{setTooltipOfText(node.label)}</Text>
      </NodeContent>

    </Container>
  )
}

Node.propTypes = {
  node: PropTypes.object,
  index: PropTypes.number,
  total: PropTypes.number,
  link: PropTypes.string,
  stroke: PropTypes.string,
}

export default Node

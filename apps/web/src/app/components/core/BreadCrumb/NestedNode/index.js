import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import ellipses from 'assets/images/ellipeses.png'
import hoverEllipses from 'assets/images/ellipeses_hover.png'

import {
  Container,
  NodeContent,
  Text,
  Popover,
  Item,
  Background,
} from './styled'

const Node = ({ node, list, total, index, stroke }) => {
  const [open, setOpen] = useState(false)

  const handleClick = () =>
    setOpen(!open)

  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
      onClick={handleClick}
      stroke={stroke}
    >
      <Background open={open} />
      <Popover open={open}>

        {list.map((item) => {
          return (
            <Item onClick={() => navigate(item.link)}>
              <Text>{item.label}</Text>
            </Item>

          )
        })}

      </Popover>
      <NodeContent z={total - index}
      >
        {
          !open
            ? <img src={ellipses} />
            : <img src={hoverEllipses} />}
      </NodeContent>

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

export default Node

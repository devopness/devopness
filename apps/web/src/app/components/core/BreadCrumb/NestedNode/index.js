import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import ellipses from 'assets/images/ellipeses.png'
import hoverEllipses from 'assets/images/ellipeses_hover.png'

import Dropdown from '../../../../../components/Dropdown'

import {
  Container,
  NodeContent
} from './styled'

const Node = ({ node, list, total, index, stroke }) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => setAnchorEl(event.currentTarget)

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleDropdownClosure = (callback) => {
    handleClose()
    if (callback) {
      callback()
    }
  }

  const options = list.map(item => ({
    ...item,
    onClick: () => {
      navigate(item.link)
    }
  }))

  return (
    <Container
      last={total - 1 === index}
      z={total - index}
      key={node.label + index}
      stroke={stroke}
    >
      <Dropdown
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        handleClickItem={handleDropdownClosure}
        items={options}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      />
      <NodeContent
        z={total - index}
        aria-describedby={id}
        onClick={handleClick}
      >
        { <img src={!open ? ellipses : hoverEllipses} /> }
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

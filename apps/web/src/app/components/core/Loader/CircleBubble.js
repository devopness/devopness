import React from 'react'
import PropTypes from 'prop-types'
import { BubbleSpinLoader } from 'react-css-loaders'
import styled from 'styled-components'

const BubbleSpinLoaderCustom = styled(BubbleSpinLoader)`
  &&& {
    margin: 5px;
  }
`

const CircleBubble = ({ color, ...restProps }) => (<>
  <BubbleSpinLoaderCustom color={color} {...restProps} />
</>)

CircleBubble.propTypes = {
  color: PropTypes.string
}

export default CircleBubble

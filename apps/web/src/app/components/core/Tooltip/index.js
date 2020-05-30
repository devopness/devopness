import React, { useRef, useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import { makeStyles } from '@material-ui/core/styles'
import Tooltip from '@material-ui/core/Tooltip'

import { Children } from './styled'

const useStylesBootstrap = styles => makeStyles(theme => ({ tooltip: styles }))(Tooltip)

const TooltipComponent = ({ children, styles, disabled, onlyWithEllipsisPoints, ...restProps }) => {
  const [isOverflowed, setIsOverflow] = useState(false)
  const textElementRef = useRef()

  useEffect(() => {
    setIsOverflow(textElementRef.current.scrollWidth > textElementRef.current.clientWidth)
  }, [])

  const classes = useStylesBootstrap({ fontSize: '11px', fontFamily: 'Roboto', ...styles })
  const disabledHover = onlyWithEllipsisPoints && !isOverflowed

  return (
    <Tooltip
      classes={classes}
      disableFocusListener
      disableTouchListener
      disableHoverListener={disabled || disabledHover}
      placement='bottom-start'
      {...restProps}
    >
      <Children ref={textElementRef} >{children}</Children>
    </Tooltip>
  )
}

TooltipComponent.propTypes = {
  children: PropTypes.any,
  styles: PropTypes.object,
  disabled: PropTypes.bool,
  onlyWithEllipsisPoints: PropTypes.boll,
}

export default TooltipComponent

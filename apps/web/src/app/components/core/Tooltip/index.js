import React, { useRef, useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import { makeStyles } from '@material-ui/core/styles'
import Tooltip from '@material-ui/core/Tooltip'

import {
  DivChildren,
  SpanChildren,
  Wrapper
} from './styled'

const useStylesBootstrap = styles => makeStyles(theme => ({ tooltip: styles }))(Tooltip)

const TooltipComponent = ({ children, styles, disabled, simpleText, onlyWithEllipsisPoints, ...restProps }) => {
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
      <Wrapper>
        {
          simpleText
            ? <SpanChildren ref={textElementRef} >{children}</SpanChildren>
            : <DivChildren ref={textElementRef} >{children}</DivChildren>
        }
      </Wrapper>
    </Tooltip>
  )
}

TooltipComponent.propTypes = {
  children: PropTypes.any,
  styles: PropTypes.object,
  disabled: PropTypes.bool,
  onlyWithEllipsisPoints: PropTypes.bool,
  simpleText: PropTypes.bool,
}

export default TooltipComponent

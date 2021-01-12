import React, { useRef, useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import { makeStyles } from '@material-ui/core/styles'
import Tooltip from '@material-ui/core/Tooltip'

import useWindowSize from '../../../../hooks/useWindowSize'

import {
  SpanChildren,
  Wrapper
} from './styled'

const useStylesBootstrap = styles => makeStyles(theme => ({ tooltip: styles }))(Tooltip)

const TooltipComponent = ({
  styles,
  disabled,
  simpleText,
  onlyWithEllipsisPoints,
  children,
  ...restProps
}) => {
  const [isOverflowed, setIsOverflow] = useState(false)
  const [width, height] = useWindowSize()

  const textElementRef = useRef()

  useEffect(() => {
    setIsOverflow(textElementRef.current.scrollWidth > textElementRef.current.clientWidth)
  }, [width, height])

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
      {
        simpleText
          ? <Wrapper>
            <SpanChildren ref={textElementRef} className='translate'>{children}</SpanChildren>
          </Wrapper>
          : <SpanChildren ref={textElementRef} className='translate'>{children}</SpanChildren>
      }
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

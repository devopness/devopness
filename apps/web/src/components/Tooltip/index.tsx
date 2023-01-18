import React, { useRef, useState, useEffect, memo } from 'react'
import TooltipCore, { TooltipProps } from '@material-ui/core/Tooltip'
import { makeStyles } from '@material-ui/core/styles'

import { getColor } from 'src/helpers/theme'

import useWindowSize from '../../hooks/useWindowSize'

import { ContentChildren } from './styled'

interface TooltipComponentProps extends TooltipProps {
  /**
   * Define component styles
   */
  styles?: {
    /**
     * Tooltip background color.
     */
    backgroundColor?: string;
    /**
     * Tooltip background color;
     * - Does not work with JSX children
     */
    color?: string;
  };
  /**
   * If `true`, hover in the tooltip is disabled.
   */
  disableHover?: boolean;
  /**
   * If `true`, hover in the tooltip is disabled and enabled only when the
   * element reaches the limit of the width of the contained element.
   */
  enableOnlyWithEllipsisPoints?: boolean;
  children: any;
}

const useStylesBootstrap = (styles: any) => makeStyles(() => ({ tooltip: styles }))(TooltipCore)

const Tooltip = ({
  styles = {
    backgroundColor: getColor('secondary'),
  },
  disableHover = false,
  enableOnlyWithEllipsisPoints = false,
  title = '',
  children,
  ...restProps
}: TooltipComponentProps) => {
  const [isOverflowed, setIsOverflow] = useState(false)
  const [width, height] = useWindowSize()

  const contentChildrenRef = useRef<HTMLSpanElement>(null)

  const classes = useStylesBootstrap({
    fontSize: '11px',
    fontFamily: 'Roboto',
    backgroundColor: styles?.backgroundColor,
    color: styles?.color
  })

  const disableHoverListener = enableOnlyWithEllipsisPoints && !isOverflowed

  const elementChildren = <ContentChildren ref={contentChildrenRef} className='translate'>{children}</ContentChildren>

  useEffect(() => {
    if (contentChildrenRef?.current) {
      // returns the width of the element
      const elementWidth = contentChildrenRef.current.clientWidth
      // returns the width of the content enclosed in an element
      const containedElementWidth = contentChildrenRef.current.scrollWidth
      setIsOverflow(containedElementWidth > elementWidth)
    }
  }, [width, height])

  return (
    <TooltipCore
      placement='bottom-start'
      classes={classes}
      disableHoverListener={disableHover || disableHoverListener}
      disableFocusListener
      disableTouchListener
      title={title}
      {...restProps}
    >
      {elementChildren}
    </TooltipCore>
  )
}

export default memo(Tooltip)

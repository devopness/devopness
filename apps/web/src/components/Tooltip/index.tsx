import React, { useRef, useState, useEffect, memo } from 'react'

import { makeStyles } from '@material-ui/core/styles'
import type { TooltipProps } from '@material-ui/core/Tooltip'
import TooltipCore from '@material-ui/core/Tooltip'

import useWindowSize from '../../hooks/useWindowSize'
import { ContentChildren } from './styled'
import { getColor } from 'src/helpers/theme'

type Nullable<T extends object> = { [K in keyof T]: T[K] | null | undefined }

interface TooltipComponentProps
  extends Omit<TooltipProps, 'title'>,
    Nullable<Pick<TooltipProps, 'title'>> {
  /**
   * Define component styles
   */
  styles?: {
    /**
     * Tooltip background color.
     * (Does not work with JSX children)
     */
    backgroundColor?: string
    /**
     * font color
     */
    color?: string
  }
  /**
   * If `true`, hover in the tooltip is disabled.
   */
  disableHover?: boolean
  /**
   * If `true`, hover in the tooltip is disabled and enabled only when the
   * element reaches the limit of the width of the contained element.
   */
  enableOnlyWithEllipsisPoints?: boolean
  children: any

  /**
   * It should be defined when the componente is going to be used
   * in the controlled way
   */
  open?: boolean
}

const useStylesBootstrap = (styles: any) =>
  makeStyles(() => ({ tooltip: styles }))(TooltipCore)

function Tooltip({
  styles = {
    backgroundColor: getColor('secondary'),
  },
  disableHover = false,
  enableOnlyWithEllipsisPoints = false,
  title = '',
  children,
  open,
  ...restProps
}: TooltipComponentProps) {
  const [
    isOverflowed,
    setIsOverflow,
  ] = useState(false)
  const [
    width,
    height,
  ] = useWindowSize()
  const isControlled = open !== undefined
  const contentChildrenRef = useRef<HTMLSpanElement>(null)

  const classes = useStylesBootstrap({
    fontSize: '11px',
    fontFamily: 'Roboto',
    backgroundColor: styles?.backgroundColor,
    color: styles?.color,
  })

  const disableHoverListener = enableOnlyWithEllipsisPoints && !isOverflowed

  const elementChildren = (
    <ContentChildren
      ref={contentChildrenRef}
      className="translate"
    >
      {children}
    </ContentChildren>
  )

  useEffect(() => {
    if (contentChildrenRef?.current) {
      // returns the width of the element
      const elementWidth = contentChildrenRef.current.clientWidth
      // returns the width of the content enclosed in an element
      const containedElementWidth = contentChildrenRef.current.scrollWidth
      setIsOverflow(containedElementWidth > elementWidth)
    }
  }, [
    width,
    height,
  ])
  return (
    <TooltipCore
      placement="bottom-start"
      classes={classes}
      disableHoverListener={
        disableHover || disableHoverListener || isControlled
      }
      disableFocusListener
      disableTouchListener
      title={title ?? ''}
      open={open}
      {...restProps}
    >
      {elementChildren}
    </TooltipCore>
  )
}

export default memo(Tooltip)

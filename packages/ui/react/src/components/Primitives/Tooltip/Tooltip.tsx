'use client'

import { useEffect, useRef, useState } from 'react'

import { styled } from '@mui/material/styles'
import type { TooltipProps } from '@mui/material/Tooltip'
import MuiTooltip, { tooltipClasses } from '@mui/material/Tooltip'

import { ContentChildren } from './Tooltip.styled'
import { getColor } from 'src/colors'
import { Unwrap } from 'src/components/types'
import { getFont } from 'src/fonts'

/**
 * Open on the first tap because disabled controls cannot be hovered on touch.
 */
const TOUCH_ENTER_DELAY_MS = 0

/**
 * Keep the message visible long enough to read after the finger lifts.
 */
const TOUCH_LEAVE_DELAY_MS = 4000

type Nullable<T extends object> = { [K in keyof T]: T[K] | null | undefined }

type TooltipComponentProps = Unwrap<
  {
    /**
     * Tooltip reference element.
     */
    children: React.ReactNode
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
     * Let the message open on tap. Disabled controls cannot be hovered on
     * touch screens, so their explanation needs a touch trigger.
     */
    enableTouch?: boolean
    /**
     * If `true`, hover in the tooltip is disabled and enabled only when the
     * content overflows horizontally or is truncated by a line clamp.
     */
    enableOnlyWithEllipsisPoints?: boolean
    /**
     * It should be defined when the component is going to be used
     * in the controlled way
     */
    open?: boolean
  } & Omit<TooltipProps, 'title' | 'children'> &
    Nullable<Pick<TooltipProps, 'title'>>
>

const DEFAULT_BACKGROUND_COLOR = getColor('blue.950')

const hasLineClampedOverflow = (element: HTMLElement) =>
  Array.from(element.querySelectorAll<HTMLElement>('*')).some((child) => {
    const lineClamp = window
      .getComputedStyle(child)
      .getPropertyValue('-webkit-line-clamp')

    return (
      lineClamp !== '' &&
      lineClamp !== 'none' &&
      child.scrollHeight > child.clientHeight
    )
  })

const BaseTooltip = ({ className, ...tooltipProps }: TooltipProps) => (
  <MuiTooltip
    {...tooltipProps}
    classes={{ popper: className }}
    data-testid="tooltip"
  />
)

const WrappedTooltip = styled(BaseTooltip)<{
  $color?: string
  $backgroundColor?: string
}>(({ $color, $backgroundColor }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    color: $color,
    backgroundColor: $backgroundColor ?? DEFAULT_BACKGROUND_COLOR,
    fontSize: '11px',
    fontFamily: getFont('roboto'),
  },
}))

const StyledTooltip = ({
  styles,
  ...props
}: Pick<TooltipComponentProps, 'styles'> & TooltipProps) => (
  <WrappedTooltip
    {...props}
    $color={styles?.color}
    $backgroundColor={styles?.backgroundColor}
  />
)

/** Display informative text when users hover over a child element */
const Tooltip = ({
  disableHover = false,
  enableOnlyWithEllipsisPoints = false,
  enableTouch = false,
  title = '',
  children,
  ...props
}: TooltipComponentProps) => {
  const [isOverflowed, setIsOverflowed] = useState(false)
  const isControlled = props.open !== undefined
  const contentChildrenRef = useRef<HTMLSpanElement>(null)

  const disableHoverListener = enableOnlyWithEllipsisPoints && !isOverflowed

  const checkOverflow = (windowRefValue: HTMLSpanElement) => {
    const next =
      windowRefValue.scrollWidth > windowRefValue.clientWidth ||
      hasLineClampedOverflow(windowRefValue)

    setIsOverflowed((previousValue) =>
      previousValue === next ? previousValue : next
    )
  }

  useEffect(() => {
    const refValue = contentChildrenRef.current

    if (!refValue) return

    const updateOverflow = () => checkOverflow(refValue)

    // Initial check
    updateOverflow()

    let resizeObserver: ResizeObserver | null = null

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateOverflow)

      try {
        resizeObserver.observe(refValue)
      } catch (error) {
        console.error('Tooltip: ResizeObserver observe failed', error)
      }
    }

    // as a fallback listen to window resize
    window.addEventListener('resize', updateOverflow)

    return () => {
      window.removeEventListener('resize', updateOverflow)
      if (resizeObserver) resizeObserver.disconnect()
    }
  }, [contentChildrenRef])

  return (
    <StyledTooltip
      placement="bottom-start"
      disableHoverListener={
        disableHover || disableHoverListener || isControlled
      }
      disableFocusListener
      disableTouchListener={!enableTouch}
      enterTouchDelay={enableTouch ? TOUCH_ENTER_DELAY_MS : undefined}
      leaveTouchDelay={enableTouch ? TOUCH_LEAVE_DELAY_MS : undefined}
      title={title}
      {...props}
    >
      <ContentChildren
        ref={contentChildrenRef}
        className="translate"
      >
        {children}
      </ContentChildren>
    </StyledTooltip>
  )
}

export { Tooltip }
export type { TooltipComponentProps as TooltipProps }

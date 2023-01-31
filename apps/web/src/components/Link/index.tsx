import React from 'react'

import { StyledLink, ReachLink } from './styled'
import { Colors } from 'src/helpers/theme'

export interface LinkProps {
  href?: string | undefined
  children?: React.ReactNode
  color?: Colors
  fontSize?: '13px' | '14px'
  fontWeight?: 'normal' | 'bold'
  style?: React.CSSProperties
  rel?: string | undefined
  to?: string
  className?: string
  tabIndex?: number | undefined
  target?: string
}

export default function Link(props: LinkProps) {
  const {
    target = '_self',
    href = undefined,
    children,
    fontSize = '13px',
    fontWeight = 'normal',
    color = 'primary',
    style = {},
    rel = undefined,
    to,
    className,
    tabIndex = undefined,
  } = props

  /**
   * In addition to the `StyledLink` inside `styled.ts`,
   * I had to create the `ReachLink` component.
   * It is exactly the same as `StyledLink`, but uses `@reach/router`.
   * I didn't know how to implement `@reach/router` in `StyledLink` component
   * without breaking links that don't need `@reach/router`,
   * which is why I can return one or another component in `Link.tsx`.
   * I didn't like this solution (as much as it works)
   */

  if (to) {
    return (
      <ReachLink
        to={to}
        className={className}
        tabIndex={tabIndex}
        style={style}
        fontSize={fontSize}
        fontWeight={fontWeight}
        color={color}
      >
        {children}
      </ReachLink>
    )
  }

  return (
    <StyledLink
      target={target}
      rel={rel || undefined}
      style={style}
      href={href || undefined}
      fontSize={fontSize}
      fontWeight={fontWeight}
      color={color}
    >
      {!children ? href : children}
    </StyledLink>
  )
}

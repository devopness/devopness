import type { HTMLProps } from 'react'
import React from 'react'

import { StyledLink, ReachLink } from './styled'
import type { Color } from 'src/helpers/theme'

export interface LinkProps
  extends Omit<HTMLProps<HTMLAnchorElement>, 'color' | 'ref' | 'as'> {
  children?: React.ReactNode
  color?: Extract<Color, `tailwind.${string}`>
  fontSize?: '13px' | '14px'
  fontWeight?: 'normal' | 'bold'
  style?: React.CSSProperties
  rel?: string | undefined
  to?: string
  className?: string
  tabIndex?: number | undefined
  target?: '_blank' | '_self'
  isExternalUrl: boolean
}

export default function Link({
  target,
  children,
  fontSize = '13px',
  fontWeight = 'normal',
  color = 'tailwind.purple.500',
  style = {},
  rel = undefined,
  to,
  className,
  tabIndex = undefined,
  isExternalUrl,
  ...props
}: LinkProps) {
  if (isExternalUrl) {
    return (
      <StyledLink
        target={target || '_blank'}
        style={style}
        href={to || undefined}
        fontSize={fontSize}
        fontWeight={fontWeight}
        color={color}
        rel={rel || 'noopener noreferrer'}
        {...props}
      >
        {children ?? to}
      </StyledLink>
    )
  }

  return (
    <ReachLink
      to={to || ''}
      className={className}
      tabIndex={tabIndex}
      style={style}
      fontSize={fontSize}
      fontWeight={fontWeight}
      color={color}
      target={target}
      rel={rel}
      {...props}
    >
      {children}
    </ReachLink>
  )
}

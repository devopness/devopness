import React from 'react'

import { StyledLink, ReachLink } from './styled'
import { Colors } from 'src/helpers/theme'

export interface LinkProps {
  children?: React.ReactNode
  color?: Colors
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
  color = 'primary',
  style = {},
  rel = undefined,
  to,
  className,
  tabIndex = undefined,
  isExternalUrl,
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
      >
        {children || to}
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
    >
      {children || to}
    </ReachLink>
  )
}

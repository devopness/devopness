import type { HTMLProps } from 'react'
import React from 'react'

import type { ILink as StyledLinkProps } from './styled'
import { StyledLink, ReachLink } from './styled'
import iconLoader from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'

export type LinkProps = Omit<
  HTMLProps<HTMLAnchorElement>,
  'color' | 'ref' | 'as'
> & {
  children?: React.ReactNode
  color?: Color
  fontSize?: '13px' | '14px'
  fontWeight?: 'normal' | 'bold'
  style?: React.CSSProperties
  rel?: string | undefined
  to?: string
  className?: string
  tabIndex?: number | undefined
  target?: '_blank' | '_self'
  isExternalUrl?: boolean
  hideUnderline?: boolean
  hideExternalUrlIcon?: boolean
} & Partial<Pick<StyledLinkProps, 'showUnderlineOnHover'>>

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
  isExternalUrl = false,
  hideUnderline = false,
  showUnderlineOnHover = false,
  hideExternalUrlIcon = false,
  ...props
}: LinkProps) {
  const ICON_SIZE = Number(fontSize.slice(0, 2))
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
        showUnderline={!hideUnderline}
        showUnderlineOnHover={showUnderlineOnHover}
        {...props}
      >
        {children ?? to}
        {!hideExternalUrlIcon && iconLoader('openInNewWindow', ICON_SIZE)}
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
      showUnderline={!hideUnderline}
      showUnderlineOnHover={showUnderlineOnHover}
      {...props}
    >
      {children}
    </ReachLink>
  )
}

// Mock Next.js Link component for Storybook
import React from 'react'

export interface LinkProps {
  href: string
  as?: string
  replace?: boolean
  scroll?: boolean
  shallow?: boolean
  passHref?: boolean
  prefetch?: boolean
  locale?: string | false
  legacyBehavior?: boolean
  onMouseEnter?: React.MouseEventHandler<HTMLAnchorElement>
  onTouchStart?: React.TouchEventHandler<HTMLAnchorElement>
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  children?: React.ReactNode
  [key: string]: any
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ href, children, onClick, ...props }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      console.log('[Storybook Mock] Next Link clicked:', href)
      onClick?.(e)
    }

    return (
      <a
        ref={ref}
        href={href}
        onClick={handleClick}
        {...props}
      >
        {children}
      </a>
    )
  }
)

Link.displayName = 'Link'

export default Link

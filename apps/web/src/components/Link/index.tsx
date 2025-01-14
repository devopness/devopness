import React from 'react'

import { Link as DevopnessLink } from '@devopness/ui-react'
import type { LinkProps as DevopnessLinkProps } from '@devopness/ui-react'
import { Link as ReachRouterLink } from '@reach/router'

import ConditionalWrapper from 'src/helpers/ConditionalWrapper'

/**
 * Default props for the Link component
 */
const DEFAULT_PROPS = {
  to: '',
  style: {
    fontSize: '13px',
    fontWeight: 'normal',
  },
  color: 'purple.800',
  rel: 'noopener noreferrer',
  target: '_blank',
} as const

export type LinkProps = DevopnessLinkProps & {
  /**
   * @deprecated use `style.fontSize` instead
   * @default '13px'
   */
  fontSize?: '13px' | '14px'
  /**
   * @deprecated use `style.fontWeight` instead
   * @default 'normal'
   */
  fontWeight?: 'normal' | 'bold'
  /**
   * Defines if the navigation will be optimized for routing inside the application
   */
  isExternalUrl?: boolean
}

/**
 * Link Component
 *
 * Wraps `@devopness/ui-react` Link
 *
 * Adds ReachLink Wrapper for usage in internal routing
 */
export default function Link({ isExternalUrl = false, ...props }: LinkProps) {
  return (
    <ConditionalWrapper
      condition={!isExternalUrl}
      wrapper={(children) => (
        <ReachRouterLink
          to={props.to ?? DEFAULT_PROPS.to}
          style={{
            /**
             * Disable text decoration on the wrapping anchor element since the styling
             * should be controlled by the inner DevopnessLink component instead
             */
            textDecoration: 'none',
          }}
        >
          {children}
        </ReachRouterLink>
      )}
    >
      <DevopnessLink
        {...DEFAULT_PROPS}
        {...props}
        style={{
          ...DEFAULT_PROPS.style,
          ...props.style,
          fontSize: props.fontSize ?? props.style?.fontSize,
          fontWeight: props.fontWeight ?? props.style?.fontWeight,
        }}
        hideExternalUrlIcon={props.hideExternalUrlIcon ?? !isExternalUrl}
      >
        {props.children ?? props.to}
      </DevopnessLink>
    </ConditionalWrapper>
  )
}

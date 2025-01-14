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
             * Using `display: contents` makes the element disappear from the DOM layout
             * while preserving its children and their event handling.
             *
             * This is safe to use with ReachRouter links because:
             * 1. Click events still bubble up through the DOM tree
             * 2. The link's functionality is preserved since event handlers remain active
             * 3. Only the visual container element is removed from layout
             *
             * References:
             * - MDN: https://developer.mozilla.org/en-US/docs/Web/CSS/display#contents
             * - CSS Spec: https://www.w3.org/TR/css-display-3/#valdef-display-contents
             */
            display: 'contents',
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

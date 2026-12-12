import { Fragment, useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Button, getColor, getFont, iconLoader } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'
import { BannerShell } from 'src/components/Banners/BannerShell'
import AppNavigationLink from 'src/components/NavigationLink'
import { formatTimestamp } from 'src/utils/timeFormatters'

import {
  Actions,
  ContentRoot,
  Description,
  Detail,
  Details,
  Footer,
  IconTile,
  TechnicalDetails,
  Title,
  TruncatedLink,
} from './styled'

type BannerAction =
  | {
      label: string
      onClick: () => void
      loading?: boolean
    }
  | {
      label: string
      href: string
    }

type StatusBannerTechnicalDetails = {
  /**
   * Short exception message shown to the user, if available
   */
  errorMessage?: string
  /**
   * DateTime of when the error happened
   */
  timestamp: Date
}

type StatusBannerProps = {
  tone: 'info' | 'error' | 'success'
  icon: Icon
  title: string
  description?: ReactNode
  details?: ReadonlyArray<readonly [label: string, value: string]>
  detail?: string
  technicalDetails?: StatusBannerTechnicalDetails
  primaryAction: BannerAction
  secondaryAction?: BannerAction
  footer?: ReactNode
  children?: ReactNode
  shellStyle?: {
    outerStyle?: CSSProperties
    cardStyle?: CSSProperties
    contentStyle?: CSSProperties
  }
}

const ICON_SIZE = 28

/**
 * React Ref Callback function to focus on element when its mounted.
 *
 * @see {@link https://react.dev/reference/react-dom/components/common#ref-callback | React Ref Callback}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus | HTMLElement.focus}
 */
const focusOnMount = (element: HTMLElement | null) => element?.focus()

/**
 * "A negative value, usually tabindex='-1', means
 * that the element is not reachable via sequential
 * keyboard navigation."
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex | tabindex}
 */
const TAB_INDEX_DISABLE_KEYBOARD_FOCUS = -1

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href) || href.startsWith('//')
}

function actionLinkStyle(variant: 'primary' | 'secondary'): CSSProperties {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box' as const,
    fontFamily: getFont('roboto'),
    fontSize: '0.875rem',
    fontWeight: 500,
    lineHeight: '1.25rem',
    textDecoration: 'none',
    borderRadius: '4px',
    padding: '0.5rem 1.25rem',
    cursor: 'pointer',
  }

  if (variant === 'secondary') {
    return {
      ...base,
      color: getColor('blue.600'),
      backgroundColor: 'transparent',
      border: `1px solid ${getColor('gray.300')}`,
    }
  }

  return {
    ...base,
    color: getColor('white'),
    backgroundColor: getColor('blue.800'),
    border: `2px solid ${getColor('blue.800')}`,
  }
}

function isHrefAction(
  action: BannerAction
): action is { label: string; href: string } {
  return 'href' in action
}

function renderActionButton(
  action: BannerAction,
  variant: 'primary' | 'secondary',
  isBusy: boolean
) {
  if (isHrefAction(action)) {
    return (
      <AppNavigationLink
        hideUnderline
        hideUnderlineOnHover
        isExternalUrl={isExternalHref(action.href)}
        rel={isExternalHref(action.href) ? 'noopener noreferrer' : undefined}
        style={actionLinkStyle(variant)}
        target="_self"
        to={action.href}
      >
        {action.label}
      </AppNavigationLink>
    )
  }

  if (variant === 'secondary') {
    return (
      <Button
        buttonType="outlinedSecondary"
        disabled={isBusy}
        onClick={action.onClick}
        style={{ borderWidth: '1px' }}
        type="button"
      >
        {action.label}
      </Button>
    )
  }

  return (
    <Button
      aria-disabled={isBusy || undefined}
      loading={action.loading}
      onClick={isBusy ? undefined : action.onClick}
      type="button"
    >
      {action.label}
    </Button>
  )
}

/**
 * Renders a single full-page banner state (including OAuth authorize flows):
 * title, optional description, optional details box, actions, and optional
 * metadata. The title receives focus when it changes so assistive tech
 * announces the new state; only the error tone uses role="alert".
 */
function StatusBanner({
  tone,
  icon,
  title,
  description,
  details,
  detail,
  technicalDetails,
  primaryAction,
  secondaryAction,
  footer,
  children,
  shellStyle,
}: StatusBannerProps): ReactNode {
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Use focusOnMount only when div is visible on page
  useEffect(() => {
    focusOnMount(titleRef.current)
  }, [title])

  const isBusy = !isHrefAction(primaryAction) && primaryAction.loading === true

  return (
    <BannerShell {...shellStyle}>
      <ContentRoot
        role={tone === 'error' ? 'alert' : 'status'}
        aria-busy={isBusy || undefined}
      >
        <IconTile
          $tone={tone}
          aria-hidden="true"
        >
          {iconLoader(icon, ICON_SIZE)}
        </IconTile>
        {/**
         * "The tabindex global attribute allows developers to make HTML elements focusable"
         * "Global attributes are attributes common to all HTML elements"
         *
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex | tabindex}
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes | Global attributes}
         */}
        <Title
          ref={titleRef}
          tabIndex={TAB_INDEX_DISABLE_KEYBOARD_FOCUS}
        >
          {title}
        </Title>
        {description && <Description>{description}</Description>}
        {children}
        {details && (
          <Details>
            {details.map(([label, value]) => (
              <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </Details>
        )}
        {detail && <Detail>Details: {detail}</Detail>}
        {/* BannerErrorTechnicalDetails shows the support block under error banners.
            Use it when the banner should show the error message and the small details
            we need for debugging. */}
        {technicalDetails && (
          <TechnicalDetails>
            <summary>Technical details</summary>
            {technicalDetails.errorMessage ? (
              <pre>
                <code>{technicalDetails.errorMessage}</code>
              </pre>
            ) : null}
            <ul>
              <li>
                URL:{' '}
                <TruncatedLink to={window.location.href}>
                  {window.location.href}
                </TruncatedLink>
              </li>
              <li>
                Date and time: {formatTimestamp(technicalDetails.timestamp)}
              </li>
            </ul>
          </TechnicalDetails>
        )}
        <Actions>
          {secondaryAction &&
            renderActionButton(secondaryAction, 'secondary', isBusy)}
          {renderActionButton(primaryAction, 'primary', isBusy)}
        </Actions>
        {footer && <Footer>{footer}</Footer>}
      </ContentRoot>
    </BannerShell>
  )
}

export { StatusBanner }
export type { BannerAction, StatusBannerProps, StatusBannerTechnicalDetails }

import React, { useEffect, useState } from 'react'
import { Alert, Button, getColor, getFont } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { useEventListener } from 'src/hooks/useEventListener'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type UpgradePlanBannerContentProps = {
  /** Banner Title */
  title: string
  /** API Error message field */
  error?: string
  /** Instructions guiding user to handle the error */
  solution?: string
  /** Button options */
  buttonProps?: {
    /** Button label text */
    label: string
    /** Button navigation url */
    url: string
  }
}

/**
 * Upgrade Plan Banner Content
 *
 * Includes title, api error message, human readable solution and navigation button
 *
 * This component handles the Banner Content,
 * for event handling and focus logic see <BannerUpgradePlan />
 *
 * @see {<BannerUpgradePlan /> @ src/router/templates/UpgradePlanBanner/index.tsx}
 */
function BannerUpgradePlanContent({
  buttonProps,
  ...props
}: UpgradePlanBannerContentProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: getFont('roboto'),
        color: getColor('blue.800'),
        height: '100%',
        flex: '1',
      }}
    >
      <div
        style={{
          display: 'flex',
          position: 'relative',
          flexDirection: 'column',
          justifyContent: 'start',
          gap: '1.875rem',
        }}
      >
        <h1
          style={{
            margin: '0',
            fontSize: '1rem',
            fontWeight: 500,
            lineHeight: '1rem',
          }}
        >
          {props.title}
        </h1>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            maxWidth: '34rem',
            fontSize: '0.875rem',
          }}
        >
          <Alert
            type="error"
            noPadding
            alertDescription={props.error}
          />
          <p>{props.solution}</p>
        </div>
        <NavigationLink
          to={buttonProps?.url}
          hideUnderline
          hideUnderlineOnHover
        >
          <Button
            style={{
              maxWidth: 'max-content',
            }}
          >
            {buttonProps?.label}
          </Button>
        </NavigationLink>
      </div>
    </div>
  )
}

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

/**
 * Banner to be rendered on PrivatePage Template when API response is "project limit exceeded"
 *
 * This component handles positioning and event listening,
 * for banner content see <BannerUpgradePlanContent />
 *
 * The banner content will be visible when @devopness-402-API-Error events are dispatched.
 *
 * @see {<BannerUpgradePlanContent /> @ src/router/templates/UpgradePlanBanner/index.tsx}
 */
function BannerUpgradePlan() {
  const [
    errorMessage,
    setErrorMessage,
  ] = useState<string | undefined>(undefined)
  const isBannerVisible = isDefined(errorMessage)
  const { pathname } = useLocation()

  useEventListener('@devopness-402-API-Error', ({ detail }) => {
    // Don't show banner on billing pages - user is already on the upgrade page
    // Check the pathname using window.location.pathname for reliability
    const currentPath = window.location.pathname
    const isOnBillingPage = currentPath.startsWith('/profile/billing')

    if (!isOnBillingPage) {
      setErrorMessage(detail.message)
    }
  })

  /** Disable Banner on route navigations */
  useEffect(() => {
    setErrorMessage(undefined)
  }, [
    pathname,
  ])

  if (!isBannerVisible) {
    return <></>
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        /**
         * "The tabindex global attribute allows developers to make HTML elements focusable"
         * "Global attributes are attributes common to all HTML elements"
         *
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex | tabindex}
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes | Global attributes}
         */
        tabIndex={TAB_INDEX_DISABLE_KEYBOARD_FOCUS}
        // Use focusOnMount only when div is visible on page
        ref={isBannerVisible ? focusOnMount : undefined}
        style={{
          width: '40%',
          paddingTop: '2rem',
          paddingBottom: '2rem',
        }}
      >
        <BannerUpgradePlanContent
          title="Upgrade your subscription plan"
          error={errorMessage}
          solution={`
            Upgrade your subscription plan to
            enable many exciting features that
            will increase your team's productivity.
          `}
          buttonProps={{
            label: 'upgrade now',
            url: joinPaths([
              '/',
              'profile',
              'billing',
            ]),
          }}
        />
      </div>
    </div>
  )
}

export { BannerUpgradePlan, BannerUpgradePlanContent }

import React, { useEffect, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
import { useEventListener } from 'src/hooks/useEventListener'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/typeGuards'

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
 * @see {<BannerUpgradePlan /> @ src/components/Banners/BannerUpgradePlan/index.tsx}
 */
function BannerUpgradePlanContent({
  buttonProps,
  title,
  error,
  solution,
}: UpgradePlanBannerContentProps) {
  const description = [error, solution?.trim()].filter(Boolean).join(' ')

  return (
    <StatusBanner
      tone="info"
      icon="info"
      title={title}
      description={description}
      primaryAction={{
        label: buttonProps?.label ?? 'Upgrade plan',
        href: buttonProps?.url ?? joinPaths(['/', 'profile', 'billing']),
      }}
    />
  )
}

/**
 * Banner to be rendered on PrivatePage Template when API response is "project limit exceeded"
 *
 * This component handles positioning and event listening,
 * for banner content see <BannerUpgradePlanContent />
 *
 * The banner content will be visible when @devopness-402-API-Error events are dispatched.
 *
 * @see {<BannerUpgradePlanContent /> @ src/components/Banners/BannerUpgradePlan/index.tsx}
 */
function BannerUpgradePlan() {
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  )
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
  }, [pathname])

  if (!isBannerVisible) {
    return <></>
  }

  // Use focusOnMount only when div is visible on page
  return (
    <BannerUpgradePlanContent
      title="Upgrade your subscription plan"
      error={errorMessage}
      solution={`
        Upgrade your subscription plan to
        enable many exciting features that
        will increase your team's productivity.
      `}
      buttonProps={{
        label: 'Upgrade plan',
        url: joinPaths(['/', 'profile', 'billing']),
      }}
    />
  )
}

export { BannerUpgradePlan, BannerUpgradePlanContent }

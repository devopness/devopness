import React, { useEffect, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
import { useEventListener } from 'src/hooks/useEventListener'

const SUPPORT_URL = import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT

/**
 * BannerServerErrorContent shows the banner body for API 500 errors.
 *
 * Use this for the visible error card. Keep the event listener and route-reset
 * logic in `BannerServerError` so the UI stays easy to reuse.
 *
 * The support details are shared with other error banners.
 */
function BannerServerErrorContent({ timestamp }: { timestamp: Date }) {
  return (
    <StatusBanner
      tone="error"
      icon="error"
      title="Something went wrong"
      description="We couldn't complete your request. Reload the page and try again. If it keeps happening, contact support with the details below."
      primaryAction={{
        label: 'Reload page',
        onClick: () => window.location.reload(),
      }}
      secondaryAction={{
        label: 'Contact support',
        href: SUPPORT_URL,
      }}
      technicalDetails={{ timestamp }}
    />
  )
}

/**
 * BannerServerError listens for the app-wide 500 event and swaps in the banner.
 *
 * Use this wrapper for visibility control only. Keep the actual banner copy in
 * `BannerServerErrorContent`.
 */
function BannerServerError({ children }: React.PropsWithChildren) {
  const [errorTimestamp, setErrorTimestamp] = useState<Date | undefined>(
    undefined
  )
  const isBannerVisible = !!errorTimestamp

  useEventListener('@devopness-500-API-Error', ({ detail }) => {
    setErrorTimestamp(detail.timestamp)
  })

  const { pathname } = useLocation()

  /** Disable Banner on route navigations */
  useEffect(() => {
    setErrorTimestamp(undefined)
  }, [pathname])

  if (!isBannerVisible) {
    return children
  }

  return <BannerServerErrorContent timestamp={errorTimestamp} />
}

export { BannerServerError, BannerServerErrorContent }

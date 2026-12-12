import React, { useEffect, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { BannerShell } from 'src/components/Banners/BannerShell'
import { useEventListener } from 'src/hooks/useEventListener'
import { BannerErrorTechnicalDetails } from 'src/components/Banners/BannerErrorTechnicalDetails'

/**
 * BannerServerErrorContent shows the banner body for API 500 errors.
 *
 * Use this for the visible error card. Keep the event listener and route-reset
 * logic in `BannerServerError` so the UI stays easy to reuse.
 *
 * The support details are shared with other error banners.
 */
function BannerServerErrorContent(
  props: React.ComponentPropsWithoutRef<typeof BannerErrorTechnicalDetails>
) {
  return (
    <BannerShell>
      <h1
        style={{
          margin: '0',
          fontSize: '1.875rem',
          lineHeight: '2.25rem',
          fontWeight: 500,
        }}
      >
        Devopness internal error
      </h1>
      <span>
        We could not complete your request due to an unexpected error.
      </span>
      <BannerErrorTechnicalDetails {...props} />
    </BannerShell>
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

export { BannerServerError }

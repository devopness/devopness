import React, { useEffect, useState } from 'react'
import { getColor, getFont } from '@devopness/ui-react'
// TODO: remove @reach/router import when migration to TanStack Router is complete
import { globalHistory } from '@reach/router'
import { useLocation } from '@tanstack/react-router'
import { useEventListener } from 'src/hooks/useEventListener'
import { BannerErrorTechnicalDetails } from 'src/router/templates/BannerErrorTechnicalDetails'

/**
 * Server Error Banner Content
 *
 * This component handles the Banner Content,
 * for event handling and focus logic see <BannerServerError />
 *
 * TODO: Refactor to compose `src/components/ErrorBanner` internally for the outer
 * layout/styling, which is nearly identical. This would reduce duplication across
 * BannerErrorBoundary, BannerNotFoundContent, and BannerServerErrorContent.
 *
 * @see {<BannerServerError /> @ src/router/templates/ServerErrorBanner/index.tsx}
 */
function BannerServerErrorContent(
  props: React.ComponentPropsWithoutRef<typeof BannerErrorTechnicalDetails>
) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: getFont('roboto'),
        color: getColor('blue.800'),
        fontSize: '1.25rem',
        lineHeight: '1.75rem',
        height: '100%',
        flex: '1',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          gap: '1.875rem',
        }}
      >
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
      </div>
    </div>
  )
}

/**
 * Banner to be rendered on PrivatePage Template when API response is "500 server error"
 *
 * This component handles event listening,
 * for banner content see <BannerServerErrorContent />
 *
 * The banner content will be visible when @devopness-500-API-Error events are dispatched.
 *
 * @see {<BannerServerErrorContent /> @ src/router/templates/ServerErrorBanner/index.tsx}
 */
function BannerServerError({ children }: React.PropsWithChildren) {
  const [
    errorTimestamp,
    setErrorTimestamp,
  ] = useState<Date | undefined>(undefined)
  const isBannerVisible = !!errorTimestamp

  useEventListener('@devopness-500-API-Error', ({ detail }) => {
    setErrorTimestamp(detail.timestamp)
  })

  const { pathname } = useLocation()

  /**
   * Disable Banner if user navigates to other pages, i.e using breadcrumbs.
   *
   * TODO: remove this useEffect when migration to TanStack Router is complete.
   * The TanStack Router pathname watcher below will handle all navigations.
   */
  useEffect(() => {
    const historyUnsubscribe = globalHistory.listen(() => {
      setErrorTimestamp(undefined)
    })

    return () => {
      historyUnsubscribe()
    }
  }, [])

  /** Disable Banner on TanStack Router navigations */
  useEffect(() => {
    setErrorTimestamp(undefined)
  }, [
    pathname,
  ])

  if (!isBannerVisible) {
    return children
  }

  return <BannerServerErrorContent timestamp={errorTimestamp} />
}

export { BannerServerError }

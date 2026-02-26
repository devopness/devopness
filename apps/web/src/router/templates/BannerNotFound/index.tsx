import React, { useEffect, useState } from 'react'
import { getColor, getFont } from '@devopness/ui-react'
// TODO: remove @reach/router import when migration to TanStack Router is complete
import { globalHistory } from '@reach/router'
import { useLocation } from '@tanstack/react-router'
import { useEventListener } from 'src/hooks/useEventListener'
import { BannerErrorTechnicalDetails } from 'src/router/templates/BannerErrorTechnicalDetails'

/**
 * Not Found Banner Content
 *
 * This component handles the Banner Content,
 * for event handling and focus logic see <BannerNotFound />
 *
 * TODO: Refactor to compose `src/components/ErrorBanner` internally for the outer
 * layout/styling, which is nearly identical. This would reduce duplication across
 * BannerErrorBoundary, BannerNotFoundContent, and BannerServerErrorContent.
 *
 * @see {<BannerNotFound /> @ src/router/templates/BannerNotFound/index.tsx}
 */
function BannerNotFoundContent(
  props: Partial<
    React.ComponentPropsWithoutRef<typeof BannerErrorTechnicalDetails>
  >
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
          Devopness could not find the page you are looking for
        </h1>
        <span>
          Please contact the project owner to check if you have the required
          permissions to view this page
        </span>
        <BannerErrorTechnicalDetails
          timestamp={new Date()}
          {...props}
        />
      </div>
    </div>
  )
}

/**
 * Banner to be rendered on PrivatePage Template when API response is "404 not found"
 *
 * This component handles event listening,
 * for banner content see <BannerNotFoundContent />
 *
 * The banner content will be visible when @devopness-404-API-Error events are dispatched.
 *
 * @see {<BannerNotFoundContent /> @ src/router/templates/BannerNotFound/index.tsx}
 */
function BannerNotFound({ children }: React.PropsWithChildren) {
  const [
    errorTimestamp,
    setErrorTimestamp,
  ] = useState<Date | undefined>(undefined)
  const isBannerVisible = !!errorTimestamp

  useEventListener('@devopness-404-API-Error', ({ detail }) => {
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

  return <BannerNotFoundContent timestamp={errorTimestamp} />
}

export { BannerNotFound, BannerNotFoundContent }

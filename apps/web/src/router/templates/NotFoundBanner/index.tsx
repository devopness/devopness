import React, { useEffect, useState } from 'react'

import { getColor, getFont, Link } from '@devopness/ui-react'
import { globalHistory } from '@reach/router'

import { useEventListener } from 'src/hooks/useEventListener'

/**
 * Not Found Banner Content
 *
 * This component handles the Banner Content,
 * for event handling and focus logic see <NotFoundBanner />
 *
 * @see {src/router/templates/NotFoundBanner/index.tsx:NotFoundBanner}
 */
function NotFoundBannerContent() {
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
        <span>
          If you need further assistance:
          <ol>
            <li>
              Copy the URL of this page:{' '}
              <Link
                to={window.location.href}
                style={{
                  fontSize: '1.25rem',
                  lineHeight: '1.75rem',
                  display: 'inline',
                  marginRight: 0,
                }}
              >
                {window.location.href}
              </Link>
            </li>
            <li>
              Ask for help on{' '}
              <Link
                to={process.env.DEVOPNESS_URL_GITHUB_DISCUSSIONS}
                style={{
                  fontSize: '1.25rem',
                  lineHeight: '1.75rem',
                  display: 'inline',
                  marginRight: 0,
                }}
              >
                Devopness Community Support
              </Link>
            </li>
          </ol>
        </span>
      </div>
    </div>
  )
}

/**
 * Banner to be rendered on PrivatePage Template when API response is "404 not found"
 *
 * This component handles event listening,
 * for banner content see <NotFoundBannerContent />
 *
 * The banner content will be visible when @devopness-404-API-Error events are dispatched.
 *
 * @see {src/router/templates/NotFoundBanner/index.tsx:NotFoundBannerContent}
 */
function NotFoundBanner({ children }: React.PropsWithChildren) {
  const [
    showBanner,
    setShowBanner,
  ] = useState(false)

  useEventListener('@devopness-403-API-Error', () => {
    setShowBanner(true)
  })

  useEventListener('@devopness-404-API-Error', () => {
    setShowBanner(true)
  })

  /** Disable Banner if user navigates to other pages, i.e using breadcrumbs */
  useEffect(() => {
    const historyUnsubscribe = globalHistory.listen(() => {
      setShowBanner(false)
    })

    return () => {
      historyUnsubscribe()
    }
  }, [])

  if (!showBanner) {
    return children
  }

  return <NotFoundBannerContent />
}

export { NotFoundBanner, NotFoundBannerContent }

import React, { useEffect, useState } from 'react'
import { getColor } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
import { useEventListener } from 'src/hooks/useEventListener'

const DISCORD_URL =
  import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_DISCORD ??
  'https://discord.com/invite/5KphsWxHeJ'

const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

const GITHUB_URL =
  import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT ??
  'https://github.com/devopness/devopness/issues'

/**
 * BannerNotFoundContent is the private-page 404 and permission banner.
 *
 * Use this when the route is missing or the user cannot access the page.
 *
 * Keep the wrapper separate so route visibility rules stay simple.
 */
function BannerNotFoundContent({
  onGoHome,
}: {
  onGoHome?: () => void
} = {}) {
  const pathname = window.location.pathname

  return (
    <StatusBanner
      tone="info"
      icon="info"
      title="Page not found"
      description="We couldn't find this page, or you may not have access to it. Check the address, or ask a project owner for access."
      details={[['Page', pathname]]}
      primaryAction={
        onGoHome
          ? { label: 'Go home', onClick: onGoHome }
          : {
              label: 'Go home',
              href: DEVOPNESS_WEB_APP_HOMEPAGE,
            }
      }
      secondaryAction={{
        label: 'Go back',
        onClick: () => window.history.back(),
      }}
      footer={
        <>
          Need help? Ask on{' '}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: getColor('blue.600') }}
          >
            Discord
          </a>{' '}
          or open an issue on{' '}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: getColor('blue.600') }}
          >
            GitHub
          </a>
          .
        </>
      }
    />
  )
}

/**
 * BannerNotFound shows or hides the 404/permission banner on private pages.
 *
 * Use this wrapper for the event listener and route reset logic. Keep the
 * visible card itself in `BannerNotFoundContent`.
 */
function BannerNotFound({ children }: React.PropsWithChildren) {
  const [isBannerVisible, setIsBannerVisible] = useState(false)

  // Make banner visible when an event is triggered with API returning a 404
  useEventListener('@devopness-404-API-Error', () => {
    setIsBannerVisible(true)
  })

  const { pathname } = useLocation()

  // Clear sticky banner state whenever route changes (pathname changes)
  useEffect(() => {
    setIsBannerVisible(false)
  }, [pathname])

  const handleGoHome = () => {
    const home = DEVOPNESS_WEB_APP_HOMEPAGE
    if (!home) {
      window.location.reload()
      return
    }

    try {
      const homeUrl = new URL(home, window.location.href)
      const alreadyOnHome =
        window.location.pathname === homeUrl.pathname &&
        window.location.host === homeUrl.host

      if (alreadyOnHome) {
        window.location.reload()
        return
      }

      window.location.assign(homeUrl.href)
    } catch {
      window.location.assign(home)
    }
  }

  if (!isBannerVisible) {
    return children
  }

  return <BannerNotFoundContent onGoHome={handleGoHome} />
}

export { BannerNotFound, BannerNotFoundContent }

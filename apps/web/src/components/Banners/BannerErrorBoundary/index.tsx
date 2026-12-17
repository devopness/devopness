import React from 'react'
import type { FallbackProps } from 'react-error-boundary'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'

const SUPPORT_URL = import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT

/**
 * BannerErrorBoundary is the visible fallback for runtime crashes.
 *
 * Use this when a React error boundary catches a thrown error and the app
 * should show a friendly crash screen with the main error message.
 *
 * The direct `BannerErrorBoundary` component is also used in a few route-state
 * branches that want the same visual result without React error-boundary props.
 */
interface BannerErrorBoundaryProps {
  /**
   * Optional runtime error from the boundary.
   *
   * We still render the banner when the error is missing so the page does not
   * fall back to a blank screen.
   */
  error?: Error
}

/**
 * BannerErrorBoundary shows the generic runtime error banner inside BannerShell.
 *
 * Keep the shell defaults intact so this banner stays aligned with the rest of
 * the browser error family.
 */
function BannerErrorBoundary({ error }: BannerErrorBoundaryProps) {
  const errorMessage = error?.message.trim()

  /**
   * A reload is the simplest recovery path after a runtime error.
   */
  const handleReload = () => {
    window.location.reload()
  }

  return (
    <StatusBanner
      tone="error"
      icon="error"
      title="Something went wrong"
      description="We couldn't complete your request. Reload the page and try again. If it keeps happening, contact support with the details below."
      primaryAction={{
        label: 'Reload page',
        onClick: handleReload,
      }}
      secondaryAction={{
        label: 'Contact support',
        href: SUPPORT_URL,
      }}
      technicalDetails={{
        errorMessage,
        timestamp: new Date(),
      }}
    />
  )
}

function BannerErrorBoundaryFallback({ error }: FallbackProps) {
  return (
    <BannerErrorBoundary error={error instanceof Error ? error : undefined} />
  )
}

export { BannerErrorBoundary, BannerErrorBoundaryFallback }

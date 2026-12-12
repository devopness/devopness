import React from 'react'
import type { FallbackProps } from 'react-error-boundary'
import { Button } from '@devopness/ui-react'
import { BannerShell } from 'src/components/Banners/BannerShell'
import { BannerErrorTechnicalDetails } from 'src/components/Banners/BannerErrorTechnicalDetails'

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
  /**
   * A reload is the simplest recovery path after a runtime error.
   */
  const handleRetry = () => {
    window.location.reload()
  }

  const errorMessage = error?.message.trim()

  return (
    <BannerShell>
      <h1
        style={{
          margin: '0',
          fontSize: '1.75rem',
          lineHeight: '2.25rem',
          fontWeight: 600,
        }}
      >
        Devopness client error
      </h1>
      <p
        style={{
          margin: '0',
        }}
      >
        We're sorry, something went wrong! :-(
      </p>
      <Button
        style={{
          alignSelf: 'flex-start',
        }}
        onClick={handleRetry}
      >
        Try Again
      </Button>
      <BannerErrorTechnicalDetails
        errorMessage={errorMessage}
        timestamp={new Date()}
      />
    </BannerShell>
  )
}

function BannerErrorBoundaryFallback({ error }: FallbackProps) {
  return (
    <BannerErrorBoundary error={error instanceof Error ? error : undefined} />
  )
}

export { BannerErrorBoundary, BannerErrorBoundaryFallback }

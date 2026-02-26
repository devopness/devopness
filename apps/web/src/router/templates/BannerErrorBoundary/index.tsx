'use client'

import React from 'react'
import { getColor, getFont } from '@devopness/ui-react'
import Button from 'src/app/_components/Button'
import { BannerErrorTechnicalDetails } from 'src/router/templates/BannerErrorTechnicalDetails'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: getFont('roboto'),
    color: getColor('blue.800'),
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    height: '100%',
    flex: '1',
  },
  banner: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    gap: '1rem',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '1rem',
    fontWeight: 500,
  },
  message: {
    color: getColor('blue.800'),
    marginBottom: '0',
  },
} as const satisfies Record<string, React.CSSProperties>

/**
 * Banner Error Boundary
 *
 * This component shows user technical details
 * about the page and how to contact support.
 *
 * TODO: Refactor to compose `src/components/ErrorBanner` internally for the outer
 * layout/styling, which is nearly identical. This would reduce duplication across
 * BannerErrorBoundary, BannerNotFoundContent, and BannerServerErrorContent.
 */
function BannerErrorBoundary() {
  const handleRetry = () => {
    window.location.reload()
  }

  return (
    <div style={styles.container}>
      <div style={styles.banner}>
        <h1 style={styles.title}>Devopness client error</h1>
        <p style={styles.message}>We're sorry, something went wrong! :-(</p>
        <Button
          style={{
            alignSelf: 'center',
          }}
          onClick={handleRetry}
        >
          Try Again
        </Button>
        <BannerErrorTechnicalDetails timestamp={new Date()} />
      </div>
    </div>
  )
}

export { BannerErrorBoundary }

import React from 'react'
import { getColor, NavigationLink } from '@devopness/ui-react'
import { formatTimestamp } from 'src/utils/timeFormatters'

import { TruncatedLink } from './styled'

/**
 * BannerErrorTechnicalDetails shows the support block under error banners.
 *
 * Use it when the banner should show the error message and the small details
 * we need for debugging.
 */
function BannerErrorTechnicalDetails({
  errorMessage,
  timestamp,
}: {
  /**
   * Short exception message shown to the user, if available
   */
  errorMessage?: string
  /**
   * DateTime of when the error happened
   */
  timestamp: Date
}) {
  return (
    <section>
      {errorMessage ? (
        <pre
          style={{
            margin: '0 0 1rem',
            padding: '0.875rem 1rem',
            borderRadius: '6px',
            backgroundColor: getColor('blue.950'),
            border: `1px solid ${getColor('blue.800')}`,
            color: getColor('blue.50'),
            overflowX: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            fontFamily:
              'ui-monospace, SFMono-Regular, SF Mono, Menlo, monospace',
            fontSize: '0.9375rem',
            lineHeight: '1.5rem',
          }}
        >
          <code>{errorMessage}</code>
        </pre>
      ) : null}
      <p style={{ margin: '0' }}>
        If the problem persists, please{' '}
        <NavigationLink
          to={import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT}
          style={{
            fontSize: 'inherit',
            lineHeight: 'inherit',
            display: 'inline',
            marginRight: 0,
          }}
        >
          contact our team
        </NavigationLink>
        , including these technical details:
      </p>
      <ul>
        <li>
          URL:{' '}
          <TruncatedLink to={window.location.href}>
            {window.location.href}
          </TruncatedLink>
        </li>
        <li>Date and time: {formatTimestamp(timestamp)}</li>
      </ul>
    </section>
  )
}

export { BannerErrorTechnicalDetails }

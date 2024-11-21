import React from 'react'

import { Link } from '@devopness/ui-react'

import { formatTimestamp } from 'src/utils/timeFormatters'

/**
 * Technical Details for Error Banners
 *
 * This component shows user tecnical details
 * about the page and how to contact support
 */
function BannerErrorTechnicalDetails({
  timestamp,
}: {
  /**
   * DateTime of when the error happened
   */
  timestamp: Date
}) {
  return (
    <span>
      If the problem persists, please{' '}
      <Link
        to={process.env.DEVOPNESS_URL_COMMUNITY_SUPPORT}
        style={{
          fontSize: '1.25rem',
          lineHeight: '1.75rem',
          display: 'inline',
          marginRight: 0,
        }}
      >
        contact our team
      </Link>
      , including these technical details:
      <ul>
        <li>
          URL:{' '}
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
        <li>Date and time: {formatTimestamp(timestamp)}</li>
      </ul>
    </span>
  )
}

export { BannerErrorTechnicalDetails }

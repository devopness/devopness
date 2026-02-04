import { getColor, getFont, Link } from '@devopness/ui-react'

/**
 * Active Plan Banner Content
 *
 * This component informs the user that they already
 * have an active subscription and provides a shortcut
 * to manage their plan via the Paddle Customer Portal.
 */
function BannerActivePlan({
  customerPortalUrl,
}: {
  /**
   * Customer Portal URL returned by Paddle API
   */
  customerPortalUrl: string
}) {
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
        flex: 1,
        padding: '2rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          gap: '1.5rem',
          maxWidth: '48rem',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '1.875rem',
            lineHeight: '2.25rem',
            fontWeight: 500,
          }}
        >
          You already have an active subscription
        </h1>
        <span>
          To update your payment method, cancel your plan, or check billing
          details, please go to the{' '}
          <Link
            to={customerPortalUrl}
            target="_blank"
            style={{
              fontSize: '1.25rem',
              lineHeight: '1.75rem',
              display: 'inline',
              marginRight: 0,
              color: getColor('blue.600'),
            }}
          >
            Customer Portal
          </Link>
          .
        </span>
      </div>
    </div>
  )
}

export { BannerActivePlan }

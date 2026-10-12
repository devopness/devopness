import { getColor, getFont, NavigationLink } from '@devopness/ui-react'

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
          gap: '1rem',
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
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            fontSize: '1rem',
            lineHeight: '1.5rem',
            color: getColor('blue.800'),
          }}
        >
          <p style={{ margin: 0 }}>
            Plan changes are not available yet. To switch plans, you need to
            cancel your current subscription first.
          </p>
          <ol
            style={{
              margin: 0,
              paddingLeft: '1.25rem',
              display: 'grid',
              gap: '0.5rem',
            }}
          >
            <li>Open the Customer Portal and cancel your current plan.</li>
            <li>Come back here and choose a new plan.</li>
          </ol>
          <NavigationLink
            to={customerPortalUrl}
            target="_blank"
            style={{
              alignSelf: 'flex-start',
              fontSize: '1rem',
              lineHeight: '1.5rem',
              display: 'inline-flex',
              marginRight: 0,
              color: getColor('blue.600'),
              fontWeight: 600,
            }}
          >
            Open Customer Portal
          </NavigationLink>
        </div>
      </div>
    </div>
  )
}

export { BannerActivePlan }

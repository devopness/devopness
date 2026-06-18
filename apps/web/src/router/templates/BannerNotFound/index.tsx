import React, { useEffect, useState } from 'react'
import { getColor, getFont } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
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
 * Not Found Banner Content
 *
 * Presents a 404 error as a Devopness action card — the product's native
 * language for "something went wrong". Both developers and non-technical
 * founders recognise the action detail format from the dashboard, making
 * the error immediately legible to all audiences.
 *
 * @see {<BannerNotFound /> @ src/router/templates/BannerNotFound/index.tsx}
 */
function BannerNotFoundContent() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: getFont('roboto'),
        height: '100%',
        flex: '1',
        padding: '2rem 1.5rem',
        boxSizing: 'border-box',
        overflowY: 'auto',
        backgroundColor: getColor('blue.750'),
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '880px',
          backgroundColor: getColor('white'),
          border: `1px solid ${getColor('gray.300')}`,
          borderRadius: '6px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
        }}
      >
        {/* Card header: status badge + action number */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.875rem 1.75rem',
            borderBottom: `1px solid ${getColor('gray.300')}`,
            backgroundColor: getColor('gray.200'),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: getColor('red.500'),
              fontWeight: 600,
              fontSize: '0.8125rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: getColor('red.500'),
                flexShrink: 0,
              }}
            />
            Failed
          </div>
          <span
            style={{
              color: getColor('slate.400'),
              fontSize: '0.8125rem',
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              letterSpacing: '0.03em',
            }}
          >
            ACTION #404
          </span>
        </div>

        {/* Card body: field rows */}
        <div
          style={{
            padding: '1.5rem 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.875rem',
          }}
        >
          {(
            [
              {
                label: 'Operation',
                value: 'Page Access',
              },
              {
                label: 'Resource',
                value: (
                  <code
                    style={{
                      fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                      fontSize: '0.875rem',
                    }}
                  >
                    {window.location.pathname}
                  </code>
                ),
              },
              {
                label: 'Status reason',
                value:
                  'Page not found or access denied. Check with project owner that you have required permissions.',
              },
            ] as { label: string; value: React.ReactNode }[]
          ).map(({ label, value }) => (
            <div
              key={label}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(130px, 160px) 1fr',
                columnGap: '1.5rem',
                alignItems: 'baseline',
                fontSize: '0.9375rem',
                lineHeight: '1.5rem',
                color: getColor('blue.800'),
              }}
            >
              <span
                style={{
                  color: getColor('gray.600'),
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                {label}
              </span>
              <span>{value}</span>
            </div>
          ))}
        </div>

        {/* Card footer: navigation CTAs */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            padding: '0.875rem 1.75rem',
            borderTop: `1px solid ${getColor('gray.300')}`,
            backgroundColor: getColor('gray.200'),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <button
              type="button"
              onClick={() => window.history.back()}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: 'transparent',
                color: getColor('blue.600'),
                border: `1px solid ${getColor('gray.300')}`,
                borderRadius: '4px',
                fontSize: '0.875rem',
                cursor: 'pointer',
                fontFamily: getFont('roboto'),
              }}
            >
              Go back
            </button>
            <span
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                fontSize: '0.75rem',
                color: getColor('slate.400'),
              }}
            >
              or
            </span>
            <button
              type="button"
              onClick={() => {
                window.location.href = DEVOPNESS_WEB_APP_HOMEPAGE
              }}
              style={{
                padding: '0.5rem 1.25rem',
                backgroundColor: getColor('blue.800'),
                color: getColor('white'),
                border: 'none',
                borderRadius: '4px',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: getFont('roboto'),
              }}
            >
              Go home
            </button>
          </div>
        </div>

        {/* Support links */}
        <div
          style={{
            borderTop: `1px solid ${getColor('gray.300')}`,
            padding: '0.75rem 1.75rem',
            fontSize: '0.8125rem',
            color: getColor('gray.600'),
          }}
        >
          Have questions or suggestions? Find us on{' '}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: getColor('blue.600') }}
          >
            Discord
          </a>{' '}
          or{' '}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: getColor('blue.600') }}
          >
            GitHub
          </a>
          .
        </div>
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
    isBannerVisible,
    setIsBannerVisible,
  ] = useState(false)

  // Make banner visible when an event is triggered with API returning a 404
  useEventListener('@devopness-404-API-Error', () => {
    setIsBannerVisible(true)
  })

  const { pathname } = useLocation()

  // Clear sticky banner state whenever route changes (pathname changes)
  useEffect(() => {
    setIsBannerVisible(false)
  }, [
    pathname,
  ])

  if (!isBannerVisible) {
    return children
  }

  return <BannerNotFoundContent />
}

export { BannerNotFound, BannerNotFoundContent }

import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
import type { BrowserEnvIssue } from 'src/helpers/browserEnv'

interface BannerStartupErrorProps {
  /** The startup problems shown in the banner body */
  issues: BrowserEnvIssue[]
}

/**
 * BannerStartupError shows browser-time config failures in a visible screen.
 */
function BannerStartupError({ issues }: BannerStartupErrorProps) {
  /**
   * Reloading helps after the user fixes local env values or refreshes a deployment.
   */
  const handleReload = () => {
    window.location.reload()
  }

  return (
    <StatusBanner
      tone="error"
      icon="error"
      title="Missing or invalid browser environment variables"
      description="The application could not start because one or more browser-time environment variables are missing or invalid."
      primaryAction={{
        label: 'Reload page',
        onClick: handleReload,
      }}
      shellStyle={{
        outerStyle: {
          minHeight: '100vh',
        },
      }}
    >
      <div>
        <p
          style={{
            margin: '0 0 0.75rem',
            fontSize: 'inherit',
            lineHeight: 'inherit',
          }}
        >
          Fix the variables below in your deployment config or `.env` file, then
          reload the page.
        </p>
        <ul
          style={{
            margin: '0',
            paddingLeft: '1.25rem',
            color: 'inherit',
          }}
        >
          {issues.map(({ envVar, description, state }) => (
            <li
              key={envVar}
              style={{
                marginBottom: '0.5rem',
                lineHeight: '1.5rem',
              }}
            >
              <code
                style={{
                  fontFamily:
                    'ui-monospace, SFMono-Regular, SF Mono, Menlo, monospace',
                  fontSize: '0.9375rem',
                }}
              >
                {envVar}
              </code>
              {' - '}
              <strong
                style={{
                  fontWeight: 600,
                }}
              >
                {state === 'missing' ? 'Missing' : 'Invalid'}
              </strong>
              {': '}
              <span>{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </StatusBanner>
  )
}

export { BannerStartupError }

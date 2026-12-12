import { Button } from '@devopness/ui-react'
import { BannerShell } from 'src/components/Banners/BannerShell'
import type { BrowserEnvIssue } from 'src/helpers/browserEnv'

interface BannerStartupErrorProps {
  /** The startup problems shown in the banner body */
  issues: BrowserEnvIssue[]
}

/**
 * BannerStartupError shows browser-time config failures in a visible screen.
 *
 * Keep it in router/templates so it stays with the other full-page banner states.
 */
function BannerStartupError({ issues }: BannerStartupErrorProps) {
  /**
   * Reloading helps after the user fixes local env values or refreshes a deployment.
   */
  const handleReload = () => {
    window.location.reload()
  }

  return (
    <BannerShell
      outerStyle={{
        minHeight: '100vh',
      }}
    >
      <p
        style={{
          margin: '0 0 0.75rem',
          fontSize: '0.8125rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        Browser startup error
      </p>
      <h1
        style={{
          margin: '0 0 1rem',
          fontSize: '1.75rem',
          lineHeight: '2.25rem',
          fontWeight: 600,
        }}
      >
        Missing or invalid browser environment variables
      </h1>
      <p
        style={{
          margin: '0 0 1rem',
          fontSize: 'inherit',
          lineHeight: 'inherit',
        }}
      >
        The application could not start because one or more browser-time
        environment variables are missing or invalid.
      </p>
      <div
        style={{
          margin: '0 0 1.5rem',
        }}
      >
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
      <Button onClick={handleReload}>Reload page</Button>
    </BannerShell>
  )
}

export { BannerStartupError }

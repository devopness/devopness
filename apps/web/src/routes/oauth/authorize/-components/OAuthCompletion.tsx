import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { redirectToOAuthClient } from 'src/utils/oauthRedirectUri'

import { clearCompletion, readCompletion } from './completionStorage'
import { StatusBanner } from './StatusBanner'

// Long enough to read the outcome before the client takes over the tab.
const OAUTH_REDIRECT_DELAY_MS = 5_000

const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

const COPY = {
  completed: {
    title: 'Authorization complete',
    withClient: (clientName: string) =>
      `Devopness is now connected to ${clientName}.`,
  },
  canceled: {
    title: 'Authorization canceled',
    withClient: (clientName: string) =>
      `No access was granted to ${clientName}.`,
  },
} as const

type OAuthCompletionProps = {
  status: 'completed' | 'canceled'
}

function OAuthCompletion({ status }: OAuthCompletionProps): ReactNode {
  const [completion] = useState(readCompletion)
  const [remainingSeconds, setRemainingSeconds] = useState(
    OAUTH_REDIRECT_DELAY_MS / 1000
  )

  const redirect = useCallback(() => {
    if (!completion) {
      return
    }

    clearCompletion()
    redirectToOAuthClient(completion.redirectUri)
  }, [completion])

  useEffect(() => {
    if (!completion) {
      return
    }

    const redirectAt = Date.now() + OAUTH_REDIRECT_DELAY_MS
    const countdown = setInterval(() => {
      setRemainingSeconds(
        Math.max(0, Math.ceil((redirectAt - Date.now()) / 1000))
      )
    }, 1000)
    const timeout = setTimeout(redirect, OAUTH_REDIRECT_DELAY_MS)

    return () => {
      clearInterval(countdown)
      clearTimeout(timeout)
    }
  }, [completion, redirect])

  const copy = COPY[status]

  if (!completion) {
    return (
      <StatusBanner
        tone="info"
        icon="key"
        title={copy.title}
        description="You can close this window."
        primaryAction={{
          label: 'Go to Devopness',
          onClick: () => redirectToOAuthClient(DEVOPNESS_WEB_APP_HOMEPAGE),
        }}
      />
    )
  }

  const host = new URL(completion.redirectUri).host

  return (
    <StatusBanner
      tone={status === 'completed' ? 'success' : 'info'}
      icon={status === 'completed' ? 'success' : 'close'}
      title={copy.title}
      description={copy.withClient(completion.clientName)}
      footer={`Redirecting to ${host} in ${remainingSeconds}s. You can close this window.`}
      primaryAction={{
        label: `Return to ${completion.clientName}`,
        onClick: redirect,
      }}
    />
  )
}

export { OAuthCompletion, OAUTH_REDIRECT_DELAY_MS }

export type { OAuthCompletionProps }

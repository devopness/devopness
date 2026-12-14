import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { redirectToOAuthClient } from 'src/utils/oauthRedirectUri'

import { clearCompletion, readCompletion } from './completionStorage'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'

// Five seconds is a UX choice, not a protocol value: enough time to read the
// outcome before the client takes over the tab.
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
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Only the timer is one-shot: if the browser blocks the custom-scheme
  // redirect, the user must still be able to retry with the Return button.
  const autoRedirectDoneRef = useRef(false)

  const stopTimers = useCallback(() => {
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current)
      countdownTimerRef.current = null
    }
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current)
      redirectTimerRef.current = null
    }
  }, [])

  const redirect = useCallback(() => {
    if (!completion) {
      return
    }

    stopTimers()
    clearCompletion()
    redirectToOAuthClient(completion.redirectUri)
  }, [completion, stopTimers])

  const autoRedirect = useCallback(() => {
    if (autoRedirectDoneRef.current) {
      return
    }

    autoRedirectDoneRef.current = true
    redirect()
  }, [redirect])

  useEffect(() => {
    if (!completion) {
      return
    }

    // Derive the countdown from a deadline so a throttled tab does not drift.
    const redirectAt = Date.now() + OAUTH_REDIRECT_DELAY_MS
    countdownTimerRef.current = setInterval(() => {
      setRemainingSeconds(
        Math.max(0, Math.ceil((redirectAt - Date.now()) / 1000))
      )
    }, 1000)
    redirectTimerRef.current = setTimeout(autoRedirect, OAUTH_REDIRECT_DELAY_MS)

    return stopTimers
  }, [completion, autoRedirect, stopTimers])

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

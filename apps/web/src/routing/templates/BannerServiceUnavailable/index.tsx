import React, { useCallback, useEffect, useRef, useState } from 'react'
import { getColor, getFont } from '@devopness/ui-react'
import {
  getApiUnavailableOverlayCopy,
  getApiUnavailableTechnicalSummary,
  type ApiUnavailableOverlayDetail,
} from 'src/helpers/apiUnavailableOverlay'
import {
  API_HEALTH_POLL_INTERVAL_MS,
  checkApiHealth,
} from 'src/helpers/checkApiHealth'
import { useEventListener } from 'src/hooks/useEventListener'
import {
  markApiAvailable,
  markApiUnavailable,
} from 'src/services/devopness/apiAvailability'

function formatLastUpdatedTimestamp(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(date)
}

function formatLastUpdated(date: Date, now = new Date()) {
  const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
  if (diffMinutes === 0) {
    return 'now'
  }
  if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`
  }

  const hours = Math.floor(diffMinutes / 60)
  return `${hours} hour${hours === 1 ? '' : 's'} ago`
}

const DOCS_URL = import.meta.env.VITE_DEVOPNESS_URL_DOCS
const MCP_URL =
  import.meta.env.VITE_DEVOPNESS_URL_MCP ?? 'https://www.devopness.com/mcp/'
const DISCORD_URL = import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_DISCORD
const GITHUB_URL = import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT

type RetryState = 'idle' | 'checking' | 'restored' | 'still-down'

/** Tips that rotate through the page */
const tips = [
  "Coffee count +1. Patience level: expert. You're doing great.",
  'Downtime = free time to plan your next feature. Daydream away.',
  'Fun fact: Devopness stands for "DevOps Happiness", I know, bad timing now, but it will be better soon',
  "Fun fact: servers need naps too. You're not alone.",
  'Maintenance mode: where procrastination becomes productivity',
  'MVP stands for Minimum Viable Patience right now',
  'Our engineers are probably more caffeinated than usual right now',
  "Somewhere a developer is finally reading the docs they've been saving for later",
  "This is what free thinking time looks like. Don't waste it.",
  'This too shall pass. And so will your deployments.',
  "Bugs don't sleep, servers apparently do",
]

/** CLI "commands" shown when user runs `devopness` in the terminal */
const devopnessCommands = [
  { name: 'docs', description: 'Open the documentation', href: DOCS_URL },
  {
    name: 'mcp',
    description: 'Install and use Devopness MCP with your AI tools',
    href: MCP_URL,
  },
  {
    name: 'community',
    description: 'Join the Discord community',
    href: DISCORD_URL,
  },
] as const

/** Easter egg commands and responses */
const easterEggCommands: Record<string, string | ((mins: number) => string)> = {
  help: 'Available commands: devopness, docs, mcp, community, retry, fun, status, eta, clear',
  clear: '', // Special case handled in submit handler
  fun: 'Why did the server go down? It needed to recharge its batteries! ⚡',
  whoami:
    'You are a patient builder using Devopness to help you change the world, one deploy at a time 🔌',
  status:
    '> Status check\n  API: 🔴 down\n  Web app: 🟡 degraded\n  Docs: 🟢 online\n  MCP: 🟢 online',
  docs: 'Opening documentation...',
  mcp: 'Opening MCP documentation...',
  community: 'Opening Discord community...',
  eta: (mins: number) => {
    if (mins === 0) return "ETA: Any minute now! We're almost done ✨"
    if (mins < 5)
      return `ETA: About ${Math.max(1, 5 - mins)} minute${Math.max(1, 5 - mins) === 1 ? '' : 's'}`
    return `ETA: Hang tight, we're still recharging... ⚡`
  },
}

function BannerServiceUnavailableContent({
  timestamp,
  overlay,
}: {
  timestamp: Date
  /**
   * First outage signal. Copy follows this kind so connection refused does
   * not keep the 503 maintenance label.
   */
  overlay: ApiUnavailableOverlayDetail
}) {
  const [retryState, setRetryState] = useState<RetryState>('idle')
  const [tick, setTick] = useState(0)
  const [allowMotion, setAllowMotion] = useState(true)
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalOutput, setTerminalOutput] = useState<string | null>(null)
  const [displayedOutput, setDisplayedOutput] = useState('')
  const [lastCommand, setLastCommand] = useState<string | null>(null)
  const [isBlinking, setIsBlinking] = useState(true)
  const [currentTip, setCurrentTip] = useState(0)
  const [lastCheckedAt, setLastCheckedAt] = useState(timestamp)
  const [isBrowserOnline, setIsBrowserOnline] = useState(
    typeof navigator === 'undefined' ? true : navigator.onLine
  )
  const terminalInputRef = useRef<HTMLInputElement>(null)
  const copy = getApiUnavailableOverlayCopy(overlay)
  const technicalSummary = getApiUnavailableTechnicalSummary(overlay)

  useEffect(() => {
    const interval = setInterval(() => setTick((c) => c + 1), 60_000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setCurrentTip(Math.floor(Math.random() * tips.length))
  }, [])

  /**
   * Offline mode disables Retry until the browser reports a connection again.
   */
  useEffect(() => {
    const handleOnline = () => setIsBrowserOnline(true)
    const handleOffline = () => setIsBrowserOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Typing animation for terminal output
  useEffect(() => {
    if (!terminalOutput) {
      setDisplayedOutput('')
      return
    }

    let index = 0
    const interval = setInterval(() => {
      index++
      setDisplayedOutput(terminalOutput.slice(0, index))
      if (index >= terminalOutput.length) {
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [terminalOutput])

  useEffect(() => {
    if (!allowMotion) return
    const cursorInterval = setInterval(() => setIsBlinking((v) => !v), 700)
    return () => clearInterval(cursorInterval)
  }, [allowMotion])

  useEffect(() => {
    if (!window.matchMedia) {
      return
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMatch = (event: MediaQueryListEvent) => {
      setAllowMotion(!event.matches)
    }

    setAllowMotion(!media.matches)
    media.addEventListener('change', handleMatch)

    return () => {
      media.removeEventListener('change', handleMatch)
    }
  }, [])

  const maintenanceStartedAt = timestamp
  const detectedAtLabel = formatLastUpdatedTimestamp(timestamp)
  const lastCheckedLabel = formatLastUpdatedTimestamp(lastCheckedAt)
  const detectedElapsed = formatLastUpdated(maintenanceStartedAt, new Date())
  const lastCheckedElapsed = formatLastUpdated(lastCheckedAt, new Date())
  void tick

  /**
   * Restore the app only after the health helper says the API is answering.
   * Connection refused must keep this overlay visible.
   */
  const restoreIfApiAvailable = useCallback(async () => {
    const isAvailable = await checkApiHealth()
    setLastCheckedAt(new Date())
    if (!isAvailable) {
      return false
    }

    markApiAvailable()
    window.location.reload()
    return true
  }, [])

  /**
   * While the overlay is up, keep probing so users do not have to click Retry
   * after a short outage. The interval is long enough to avoid request storms.
   */
  useEffect(() => {
    const interval = window.setInterval(() => {
      void restoreIfApiAvailable()
    }, API_HEALTH_POLL_INTERVAL_MS)

    return () => {
      window.clearInterval(interval)
    }
  }, [restoreIfApiAvailable])

  const handleRetry = async () => {
    setRetryState('checking')

    const didRestore = await restoreIfApiAvailable()
    if (didRestore) {
      setRetryState('restored')
      return
    }

    setRetryState('still-down')
    setTimeout(() => {
      setRetryState('idle')
    }, 3_000)
  }

  const retryButtonLabel =
    retryState === 'checking'
      ? copy.checkingLabel
      : retryState === 'restored'
        ? 'Service restored ✨'
        : 'Retry'

  const nextCheckDescription =
    retryState === 'restored'
      ? 'Service is back! Reloading your page now.'
      : retryState === 'still-down'
        ? copy.stillDownNextAction
        : copy.idleNextAction

  const isOfflineRetryBlocked =
    copy.retryDisabledWhenOffline && !isBrowserOnline
  const isActionDisabled =
    retryState === 'checking' ||
    retryState === 'restored' ||
    isOfflineRetryBlocked
  const isButtonInteractive = !isActionDisabled

  const handleTerminalSubmit = useCallback(() => {
    const cmd = terminalInput.trim().toLowerCase()
    if (!cmd) return

    const diffMinutes = Math.floor(
      (new Date().getTime() - maintenanceStartedAt.getTime()) / (1000 * 60)
    )

    // Clear command
    if (cmd === 'clear') {
      setTerminalInput('')
      setTerminalOutput(null)
      setDisplayedOutput('')
      setLastCommand(null)
      terminalInputRef.current?.focus()
      return
    }

    // Link commands - open URL and show message
    if (cmd === 'docs') {
      setTerminalOutput('Opening documentation...')
      setLastCommand('docs')
      setTimeout(() => window.open(DOCS_URL, '_blank'), 500)
      return
    }

    if (cmd === 'mcp') {
      setTerminalOutput('Opening MCP documentation...')
      setLastCommand('mcp')
      setTimeout(() => window.open(MCP_URL, '_blank'), 500)
      return
    }

    if (cmd === 'community') {
      setTerminalOutput('Opening Discord community...')
      setLastCommand('community')
      setTimeout(() => window.open(DISCORD_URL, '_blank'), 500)
      return
    }

    // Retry command
    if (cmd === 'retry') {
      handleRetry()
      setLastCommand('retry')
      return
    }

    // Check for easter eggs
    if (cmd === 'eta' && typeof easterEggCommands.eta === 'function') {
      setTerminalOutput(easterEggCommands.eta(diffMinutes))
      setLastCommand('eta')
      return
    }

    if (easterEggCommands[cmd]) {
      const response = easterEggCommands[cmd]
      setTerminalOutput(
        typeof response === 'function' ? response(diffMinutes) : response
      )
      setLastCommand(cmd)
      return
    }

    // Standard commands
    if (cmd === 'devopness' || cmd === 'help') {
      setTerminalOutput(null) // Signal to show the standard devopness output
      setLastCommand(cmd)
      return
    }

    // Invalid command - show help
    setTerminalOutput(easterEggCommands.help as string)
    setLastCommand('invalid')
  }, [terminalInput, maintenanceStartedAt, handleRetry])

  const handleTerminalKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      // Ctrl+L or Cmd+L to clear terminal
      if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault()
        setTerminalInput('')
        setTerminalOutput(null)
        setDisplayedOutput('')
        terminalInputRef.current?.focus()
        return
      }

      if (e.key === 'Enter') {
        e.preventDefault()
        handleTerminalSubmit()
      }
    },
    [handleTerminalSubmit]
  )

  return (
    <>
      <style>
        {`
          .devopness-maintenance-shell {
            width: min(680px, 100%);
            flex-shrink: 1;
            min-height: 0;
          }
          .devopness-maintenance-shell-enter {
            animation: devopness-fade-up 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          @keyframes devopness-fade-up {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
          .devopness-terminal-input {
            background: transparent;
            border: none;
            outline: none;
            color: #00ff00;
            font: inherit;
            width: 100%;
            min-width: 8ch;
          }
          .devopness-terminal-input::placeholder {
            color: #00aa00;
          }
          .devopness-terminal-input::selection {
            background: #00ff00;
            color: #000;
          }
          .devopness-terminal-cursor {
            display: inline-block;
            width: 0.5em;
            height: 1em;
            margin-left: 0.1em;
            background: #00ff00;
            opacity: ${isBlinking ? 1 : 0};
            transition: opacity 0.1s step-end;
          }
          .devopness-terminal-cmd-link {
            color: #00ffff;
            text-decoration: none;
          }
          .devopness-terminal-cmd-link:hover {
            text-decoration: underline;
            color: #00ff00;
          }
          .devopness-terminal-section {
            overflow-y: auto;
            scrollbar-width: none;
          }
          .devopness-terminal-section::-webkit-scrollbar {
            display: none;
          }
          .devopness-status-grid {
            display: grid;
            grid-template-columns: minmax(130px, 160px) 1fr;
            column-gap: 1.5rem;
            align-items: baseline;
          }
          .devopness-scope-flex {
            display: flex;
            gap: 0.75rem;
          }
          @media (max-width: 640px) {
            .devopness-status-grid {
              grid-template-columns: minmax(90px, 110px) 1fr;
              column-gap: 0.75rem;
            }
            .devopness-scope-flex {
              flex-direction: column;
              gap: 0.2rem;
            }
          }
        `}
      </style>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          flex: '1',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #0a0e27 0%, #16213e 100%)',
          fontFamily: getFont('roboto'),
          color: '#e0e0e0',
          minHeight: '0',
        }}
      >
        <div
          style={{
            padding: '0',
            borderRadius: '0.75rem',
            border: '2px solid #00aa00',
            boxShadow:
              '0 0 20px rgba(0, 255, 0, 0.1), inset 0 0 20px rgba(0, 255, 0, 0.05)',
            backgroundColor: '#0f1419',
            overflow: 'auto',
            maxHeight: '100%',
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
          className={`devopness-maintenance-shell ${
            allowMotion ? 'devopness-maintenance-shell-enter' : ''
          }`}
        >
          {/* Header with status badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.875rem 1.75rem',
              borderBottom: '1px solid #00aa00',
              backgroundColor: '#0a0f1a',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#00ffff',
                fontWeight: 600,
                fontSize: '0.8125rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#ffaa00',
                  flexShrink: 0,
                  animation: allowMotion
                    ? 'pulse 3s ease-in-out infinite'
                    : 'none',
                }}
              />
              {copy.badge}
            </div>
            <span
              style={{
                color: '#00aa00',
                fontSize: '0.8125rem',
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                letterSpacing: '0.03em',
              }}
            >
              STATUS {copy.statusCode}
            </span>
          </div>

          {/* Status label */}
          <div
            style={{
              padding: '1rem 1.75rem',
              borderBottom: '1px solid #00aa00',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                color: '#00aa00',
                fontSize: '0.85rem',
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                letterSpacing: '0.05em',
              }}
            >
              DEVOPNESS PLATFORM
            </div>
          </div>

          {/* Status fields grid (borrowed from 404 structure) */}
          <div
            style={{
              padding: '1.25rem 1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.7rem',
              borderBottom: '1px solid #00aa00',
            }}
            role="status"
            aria-live="polite"
          >
            {(
              [
                {
                  label: 'Status',
                  value: copy.status,
                },
                {
                  label: 'Scope',
                  value: (
                    <span className="devopness-scope-flex">
                      <span style={{ color: '#ff4444' }}>🔴 API</span>
                      <span style={{ color: '#ffaa00' }}>🟡 Web App</span>
                      <a
                        href={DOCS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#00ff00', textDecoration: 'none' }}
                      >
                        🟢 Docs
                      </a>
                      <a
                        href={MCP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#00ff00', textDecoration: 'none' }}
                      >
                        🟢 MCP
                      </a>
                    </span>
                  ),
                },
                {
                  label: 'Detected',
                  value: (
                    <code
                      style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                        fontSize: '0.875rem',
                        color: '#00ffff',
                      }}
                    >
                      {detectedElapsed} ({detectedAtLabel})
                    </code>
                  ),
                },
                {
                  label: 'Last checked',
                  value: (
                    <code
                      style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                        fontSize: '0.875rem',
                        color: '#00ffff',
                      }}
                    >
                      {lastCheckedElapsed} ({lastCheckedLabel})
                    </code>
                  ),
                },
                {
                  label: 'Next action',
                  value: nextCheckDescription,
                },
              ] as { label: string; value: React.ReactNode }[]
            ).map(({ label, value }) => (
              <div
                key={label}
                className="devopness-status-grid"
                style={{
                  fontSize: '0.9375rem',
                  lineHeight: '1.5rem',
                  color: '#00ff00',
                }}
              >
                <span
                  style={{
                    color: '#00aa00',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    fontFamily: 'ui-monospace, monospace',
                  }}
                >
                  {label}
                </span>
                <span>{value}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '0.75rem 1.75rem',
              borderBottom: '1px solid #00aa00',
              color: '#00aa00',
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              fontSize: '0.75rem',
            }}
          >
            <details>
              <summary
                style={{
                  cursor: 'pointer',
                  color: '#00ffff',
                }}
              >
                Technical details
              </summary>
              <code
                style={{
                  display: 'block',
                  marginTop: '0.5rem',
                  color: '#00ffff',
                }}
              >
                {technicalSummary}
              </code>
            </details>
          </div>

          {/* Interactive terminal: type `devopness` to see commands */}
          <div
            style={{
              borderRadius: '0',
              backgroundColor: '#000',
              color: '#00ff00',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              fontSize: '0.9rem',
              lineHeight: 1.6,
              padding: '1.5rem 1.75rem',
              marginBottom: '0',
              textAlign: 'left',
              borderBottom: '1px solid #00aa00',
              boxShadow: '0 0 10px rgba(0, 255, 0, 0.1)',
              minHeight: '120px',
              flex: '1 1 auto',
              overflowY: 'auto',
            }}
            className="devopness-terminal-section"
          >
            <div
              style={{
                marginBottom: '0.8rem',
                color: '#00aaaa',
                fontSize: '0.85rem',
              }}
            >
              Type <code style={{ color: '#00ffff' }}>devopness</code>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 500,
              }}
            >
              <span style={{ color: '#00ff00' }}>$</span>
              <input
                ref={terminalInputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleTerminalKeyDown}
                placeholder="devopness"
                className="devopness-terminal-input"
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                autoFocus
                aria-label="Terminal command"
                style={{ fontSize: '0.9rem', letterSpacing: '0.02em' }}
              />
              <span
                className="devopness-terminal-cursor"
                aria-hidden
              />
            </div>
            {terminalOutput !== null ? (
              <div
                style={{
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #00aa00',
                  whiteSpace: 'pre-wrap',
                  color: '#aaffaa',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                }}
              >
                {displayedOutput}
              </div>
            ) : lastCommand === 'devopness' || lastCommand === 'help' ? (
              <div
                style={{
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #00aa00',
                }}
              >
                <div
                  style={{
                    color: '#00ffff',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                  }}
                >
                  &gt; Available commands:
                </div>
                <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none' }}>
                  {devopnessCommands.map((cmd) => (
                    <li
                      key={cmd.name}
                      style={{
                        marginBottom: '0.5rem',
                        display: 'flex',
                        gap: '0.5rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      <span style={{ color: '#00ff00', minWidth: '5ch' }}>
                        {cmd.name}:
                      </span>
                      <div style={{ color: '#aaffaa' }}>
                        <a
                          href={cmd.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="devopness-terminal-cmd-link"
                          style={{ display: 'inline' }}
                        >
                          {cmd.description}
                        </a>
                      </div>
                    </li>
                  ))}
                  <li
                    style={{
                      marginBottom: 0,
                      display: 'flex',
                      gap: '0.5rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ color: '#00ff00', minWidth: '5ch' }}>
                      retry:
                    </span>
                    <button
                      type="button"
                      onClick={handleRetry}
                      disabled={isActionDisabled}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        font: 'inherit',
                        color: '#00ffff',
                        cursor: isButtonInteractive ? 'pointer' : 'not-allowed',
                        textDecoration: 'underline',
                      }}
                    >
                      Check if the platform is back and reload
                    </button>
                  </li>
                </ul>
              </div>
            ) : null}
          </div>

          {/* Action footer with message + button */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              padding: '1rem 1.75rem',
              borderBottom: '1px solid #00aa00',
            }}
          >
            <span
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                fontSize: '0.75rem',
                color: '#00aa00',
                letterSpacing: '0.03em',
                fontStyle: 'italic',
              }}
            >
              {copy.footer}
            </span>
            <span
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                fontSize: '0.7rem',
                color: '#00aaaa',
                letterSpacing: '0.02em',
                marginTop: '0.5rem',
              }}
            >
              💡 {copy.showPlayfulTips ? tips[currentTip] : copy.seriousTip}
            </span>
            <button
              type="button"
              style={{
                alignSelf: 'flex-start',
                border: '2px solid #00ff00',
                backgroundColor: isButtonInteractive ? '#00ff00' : '#444',
                color: isButtonInteractive ? '#000' : '#888',
                borderRadius: '0.5rem',
                padding: '0.7rem 1.5rem',
                fontFamily: 'ui-monospace, monospace',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: isButtonInteractive ? 'pointer' : 'not-allowed',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: allowMotion ? 'all 0.2s ease' : 'none',
                boxShadow: isButtonInteractive
                  ? '0 0 15px rgba(0, 255, 0, 0.3)'
                  : 'none',
              }}
              onMouseDown={(e) => {
                if (isButtonInteractive && allowMotion) {
                  e.currentTarget.style.boxShadow =
                    '0 0 25px rgba(0, 255, 0, 0.5)'
                  e.currentTarget.style.transform = 'scale(0.96)'
                }
              }}
              onMouseUp={(e) => {
                if (isButtonInteractive && allowMotion) {
                  e.currentTarget.style.boxShadow =
                    '0 0 15px rgba(0, 255, 0, 0.3)'
                  e.currentTarget.style.transform = 'scale(1)'
                }
              }}
              onMouseLeave={(e) => {
                if (allowMotion) {
                  e.currentTarget.style.transform = 'scale(1)'
                }
              }}
              onClick={handleRetry}
              disabled={isActionDisabled}
            >
              {retryButtonLabel}
            </button>
          </div>

          {/* Support footer: Discord and GitHub links (same as 404 page) */}
          <div
            style={{
              padding: '1rem 1.75rem',
              fontSize: '0.8125rem',
              color: '#00aa00',
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              borderTop: '1px solid #00aa00',
            }}
          >
            Have questions or suggestions? Find us on{' '}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#00ffff',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              Discord
            </a>{' '}
            or{' '}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#00ffff',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              GitHub
            </a>
            .
          </div>
        </div>
      </div>
    </>
  )
}

function BannerServiceUnavailable({ children }: React.PropsWithChildren) {
  const [errorTimestamp, setErrorTimestamp] = useState<Date | undefined>(
    undefined
  )
  const [overlay, setOverlay] = useState<
    ApiUnavailableOverlayDetail | undefined
  >(undefined)

  useEventListener('@devopness-503-API-Error', ({ detail }) => {
    /**
     * Keep the overlay up across route changes. 404/500 banners reset on
     * navigation because they are about one resource. This overlay is about
     * the whole API, so navigating to /organizations or /profile/billing
     * must not reveal empty list pages.
     *
     * Keep the first signal: a later hook must not overwrite maintenance
     * with unreachable, or the reverse.
     */
    markApiUnavailable()
    setErrorTimestamp((prev) => prev || detail.timestamp)
    setOverlay((prev) => {
      if (prev) {
        return prev
      }

      return {
        kind: detail.kind ?? 'unreachable',
        httpStatus: detail.httpStatus,
        code: detail.code,
        detailMessage: detail.detailMessage,
      }
    })
  })

  if (!errorTimestamp || !overlay) {
    return children
  }

  return (
    <BannerServiceUnavailableContent
      timestamp={errorTimestamp}
      overlay={overlay}
    />
  )
}

export { BannerServiceUnavailable }

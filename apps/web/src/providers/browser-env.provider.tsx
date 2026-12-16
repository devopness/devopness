import type { ReactNode } from 'react'
import { BannerStartupError } from 'src/components/Banners/BannerStartupError'

import { getBrowserEnvIssues } from 'src/helpers/browserEnv'

interface BrowserEnvProviderProps {
  /** The rest of the app should render only after browser env checks pass */
  children: ReactNode
}

/**
 * BrowserEnvProvider blocks the app when browser-only env vars are missing.
 *
 * This runs before auth so browser config problems show up first.
 */
function BrowserEnvProvider({ children }: BrowserEnvProviderProps) {
  const browserEnvIssues = getBrowserEnvIssues()

  if (browserEnvIssues.length > 0) {
    return <BannerStartupError issues={browserEnvIssues} />
  }

  return children
}

export default BrowserEnvProvider

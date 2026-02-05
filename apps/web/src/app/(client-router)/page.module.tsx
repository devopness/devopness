'use client'

import dynamic from 'next/dynamic'

// Client-only mount of the legacy SPA. Using dynamic import with
// `ssr: false` prevents Next from trying to server-render the legacy app
// and avoids the need to enumerate static params at build time.
const App = dynamic(
  () => import('../../index').then((component) => component.App),
  {
    ssr: false,
  }
)

export default function ClientRouter() {
  return <App />
}

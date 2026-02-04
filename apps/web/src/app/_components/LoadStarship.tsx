'use client'

import dynamic from 'next/dynamic'

const LoadStarship = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.LoadStarship),
  {
    ssr: false,
  }
)

export default LoadStarship

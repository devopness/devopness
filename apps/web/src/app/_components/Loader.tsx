'use client'

import dynamic from 'next/dynamic'

const Loader = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Loader),
  {
    ssr: false,
  }
)

export default Loader

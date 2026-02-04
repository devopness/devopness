'use client'

import dynamic from 'next/dynamic'

const ArrowHead = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.ArrowHead),
  {
    ssr: false,
  }
)

export default ArrowHead

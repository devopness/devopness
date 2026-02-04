'use client'

import dynamic from 'next/dynamic'

const Skeleton = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Skeleton),
  {
    ssr: false,
  }
)

export default Skeleton

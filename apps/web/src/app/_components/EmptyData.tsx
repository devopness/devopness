'use client'

import dynamic from 'next/dynamic'

const EmptyData = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.EmptyData),
  {
    ssr: false,
  }
)

export default EmptyData

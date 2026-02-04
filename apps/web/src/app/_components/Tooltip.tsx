'use client'

import dynamic from 'next/dynamic'

const Tooltip = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Tooltip),
  {
    ssr: false,
  }
)

export default Tooltip

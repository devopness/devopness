'use client'

import dynamic from 'next/dynamic'

const Label = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Label),
  {
    ssr: false,
  }
)

export default Label

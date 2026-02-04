'use client'

import dynamic from 'next/dynamic'

const Illustration = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Illustration),
  {
    ssr: false,
  }
)

export default Illustration

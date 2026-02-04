'use client'

import dynamic from 'next/dynamic'

const Select = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Select),
  {
    ssr: false,
  }
)

export default Select

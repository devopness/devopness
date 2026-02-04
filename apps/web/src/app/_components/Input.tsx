'use client'

import dynamic from 'next/dynamic'

const Input = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Input),
  {
    ssr: false,
  }
)

export default Input

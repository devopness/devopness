'use client'

import dynamic from 'next/dynamic'

const Button = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Button),
  {
    ssr: false,
  }
)

export default Button

'use client'

import dynamic from 'next/dynamic'

const Alert = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Alert),
  {
    ssr: false,
  }
)

export default Alert

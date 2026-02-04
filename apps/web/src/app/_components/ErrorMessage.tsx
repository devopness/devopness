'use client'

import dynamic from 'next/dynamic'

const ErrorMessage = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.ErrorMessage),
  {
    ssr: false,
  }
)

export default ErrorMessage

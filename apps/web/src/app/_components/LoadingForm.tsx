'use client'

import dynamic from 'next/dynamic'

const LoadingForm = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.FormLoading),
  {
    ssr: false,
  }
)

export default LoadingForm

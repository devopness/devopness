'use client'

import dynamic from 'next/dynamic'

const Container = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Container),
  {
    ssr: false,
  }
)

export default Container

'use client'

import dynamic from 'next/dynamic'

const Pagination = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Pagination),
  {
    ssr: false,
  }
)

export default Pagination

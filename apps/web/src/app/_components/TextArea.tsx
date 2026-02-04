'use client'

import dynamic from 'next/dynamic'

const TextArea = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.TextArea),
  {
    ssr: false,
  }
)

export default TextArea

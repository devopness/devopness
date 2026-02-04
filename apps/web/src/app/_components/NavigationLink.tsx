'use client'

import dynamic from 'next/dynamic'
import type { Link } from '@devopness/ui-react'

const NavigationLink = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Link),
  {
    ssr: false,
  }
) as typeof Link

export default NavigationLink

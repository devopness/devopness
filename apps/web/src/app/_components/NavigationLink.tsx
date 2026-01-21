'use client'

import type { Link } from '@devopness/ui-react'
import dynamic from 'next/dynamic'

const NavigationLink = dynamic(
  () => import('@devopness/ui-react').then((mod) => mod.Link),
  { ssr: false }
) as typeof Link

export default NavigationLink

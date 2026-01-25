'use client'

import useGlobalConfig from 'src/services/useGlobalConfiguration'
import { SWRConfig } from 'swr'

interface SWRConfigProviderProps {
  children: React.ReactNode
}

export default function SWRConfigProvider({
  children,
}: SWRConfigProviderProps) {
  const values = useGlobalConfig()

  return <SWRConfig value={values}>{children}</SWRConfig>
}

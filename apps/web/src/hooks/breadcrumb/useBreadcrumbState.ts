import { useEffect } from 'react'

import { useBreadcrumb } from 'src/context/breadcrumb.context'

type BreadcrumbStateProps = {
  isValidating: boolean
  isLoading: boolean
  isError: boolean | Error | undefined
}

export const useBreadcrumbState = <T extends BreadcrumbStateProps>(
  data: T
): T => {
  const { setBreadcrumbLoading, setBreadcrumbValidating, setBreadcrumbError } =
    useBreadcrumb()

  useEffect(() => {
    setBreadcrumbValidating(data.isValidating)
  }, [
    data.isValidating,
    setBreadcrumbValidating,
  ])

  useEffect(() => {
    setBreadcrumbLoading(data.isLoading)
  }, [
    data.isLoading,
    setBreadcrumbLoading,
  ])

  useEffect(() => {
    setBreadcrumbError(!!data.isError)
  }, [
    data.isError,
    setBreadcrumbError,
  ])
  return data
}

export default useBreadcrumbState

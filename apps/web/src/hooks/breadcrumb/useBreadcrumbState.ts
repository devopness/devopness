import { useEffect } from 'react'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

type BreadcrumbStateProps = {
  isValidating: boolean
  isLoading: boolean
  isError: boolean | Error
}

export const useBreadcrumbState = <T extends BreadcrumbStateProps>(
  data: T
): T => {
  const { setBreadcrumbLoading, setBreadcrumbValidating, setBreadcrumbError } =
    useBreadcrumb()

  useEffect(() => {
    setBreadcrumbValidating(data.isValidating)
  }, [data.isValidating])

  useEffect(() => {
    setBreadcrumbLoading(data.isLoading)
  }, [data.isLoading])

  useEffect(() => {
    setBreadcrumbError(data.isError)
  }, [data.isError])
  return data
}

export default useBreadcrumbState

import { ApiResponse } from '@devopness/sdk-js'
import { useEffect } from 'react'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

interface UseBreadcrumbState {
  isValidating: boolean
  loading: boolean
  isError: boolean
  // TODO: rename each api call hooks to return `data`
  [key: string]: any
  // it refers to the api response of any endpint
  // each hooks should return `data` as key
}

export const useBreadcrumbState = (data: UseBreadcrumbState) => {
  const {
    setBreadcrumbLoading,
    setBreadcrumbValidating,
    setBreadcrumbError,
  } = useBreadcrumb()

  useEffect(() => {
    setBreadcrumbValidating(data.isValidating)
  }, [data.isValidating])

  useEffect(() => {
    setBreadcrumbLoading(data.loading)
  }, [data.loading])

  useEffect(() => {
    setBreadcrumbError(data.isError)
  }, [data.isError])
  return data
}

export default useBreadcrumbState

import { useEffect, useState } from 'react'

import type { HLocation } from '@reach/router'

import useLocation from 'src/hooks/useLocation'

type UrlParamProps = HLocation<{ search: string } | null | undefined>

const getUrlParam = (param: string, urlParams: UrlParamProps) => {
  const search = new URLSearchParams(urlParams.search)
  return search.get(param)
}
const getPathNameWithoutTheLastSlash = (path: string) => path.replace(/\/$/, '')

export interface UsePaginationProps {
  ignoreUrlParams?: boolean
}

export const usePagination = (props?: UsePaginationProps) => {
  const shouldUpdatePageUrlParam = !props?.ignoreUrlParams
  const [
    pageCount,
    setPageCount,
  ] = useState<number | null>(null)
  const { navigate, location: search } = useLocation()
  const [
    currentPage,
    setCurrentPage,
  ] = useState<number | null>(
    parseInt(getUrlParam('page', search as UrlParamProps) || '') || null
  )
  const getPageParams = (page: number | null) => `?page=${page}`

  useEffect(() => {
    const urlPageParam = getUrlParam('page', search as UrlParamProps)
    if (urlPageParam) {
      if (parseInt(urlPageParam) <= 0 || !parseInt(urlPageParam)) {
        shouldUpdatePageUrlParam &&
          navigate(
            getPathNameWithoutTheLastSlash(location.pathname) + getPageParams(1)
          )
      }
    }
    setCurrentPage(urlPageParam ? parseInt(urlPageParam) : 1)
  }, [
    search,
  ])

  const onPrevious = () => {
    if (typeof currentPage === 'number') {
      setCurrentPage((page) => (typeof page === 'number' ? page - 1 : null))
      shouldUpdatePageUrlParam &&
        navigate(
          getPathNameWithoutTheLastSlash(location.pathname) +
            getPageParams(currentPage - 1)
        )
    }
  }

  const onNext = () => {
    if (typeof currentPage === 'number') {
      setCurrentPage((page) => (typeof page === 'number' ? page + 1 : null))
      shouldUpdatePageUrlParam &&
        navigate(
          getPathNameWithoutTheLastSlash(location.pathname) +
            getPageParams(currentPage + 1)
        )
    }
  }
  const onLast = () => {
    setPage(pageCount)
  }
  const onFirst = () => {
    setPage(1)
  }

  const setPage = (page: null | number) => {
    shouldUpdatePageUrlParam &&
      navigate(
        getPathNameWithoutTheLastSlash(location.pathname) + getPageParams(page)
      )
    setCurrentPage(page)
  }
  useEffect(() => {
    if (currentPage) {
      const isCurrentPageInvalid = pageCount && currentPage > pageCount
      if (isCurrentPageInvalid) {
        shouldUpdatePageUrlParam &&
          navigate(getPathNameWithoutTheLastSlash(location.pathname))
      }
    }
  }, [
    pageCount,
  ])
  return {
    currentPage,
    setPageCount: (pageCount: number) => setPageCount(pageCount),
    pagination: {
      firstPaginateAction: onFirst,
      previousPaginateAction: onPrevious,
      nextPaginateAction: onNext,
      lastPaginateAction: onLast,
      disablePreviousActions: currentPage === 1,
      disableAllActions: pageCount === 1,
      disableNextActions: currentPage === pageCount,
    },
  }
}

export default usePagination

import { useEffect, useState } from 'react'
import useLocation from 'src/hooks/useLocation'
import { HLocation } from '@reach/router'

const getUrlParam = (param: string, urlParams: HLocation) => {
  const search = new URLSearchParams(urlParams.search)
  return search.get(param)
}

export const usePaging = () => {
  const [currentPage, setCurrentPage] = useState(0)
  const [pageCount, setPageCount] = useState(0)
  const { navigate, location: search } = useLocation()

  const getPageParams = (page: number) => `?page=${page}`

  useEffect(() => {
    const urlPageParam = getUrlParam('page', search)
    setCurrentPage(urlPageParam ? parseInt(urlPageParam) : 0)
  }, [search])
  const onPrevious = () => {
    setCurrentPage((page) => page - 1)
    navigate(getPageParams(currentPage - 1))
  }
  const onNext = () => {
    setCurrentPage((page) => page + 1)
    navigate(getPageParams(currentPage + 1))
  }

  const setPage = (page: number) => {
    navigate(getPageParams(page))
    setCurrentPage(page)
  }

  return {
    currentPage,
    setPageCount: (pageCount: number) => setPageCount(pageCount),
    pagination: {
      firstPaginateAction: () => setPage(0),
      previousPaginateAction: onPrevious,
      nextPaginateAction: onNext,
      lastPaginateAction: () => setPage(pageCount),
      disablePreviousActions: currentPage === 0,
      disableAllActions: pageCount === 1,
      disableNextActions: currentPage === pageCount,
    },
  }
}

export default usePaging

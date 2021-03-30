import { useEffect, useState } from 'react'

import {
  PaginationActionProps,
  PaginationProps,
} from 'src/components/Pagination'

const defaultActionController: PaginationActionProps = {
  disableAllActions: false,
  disablePreviousActions: false,
  disableNextActions: false,
  hideFirstAndLastButton: false,
}

const usePagination = (
  pageCount: number | null,
  callbackGetPageData: (page: number) => void
): PaginationProps => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [actionController, setActionController] = useState<
    PaginationActionProps
  >(defaultActionController)

  const handleActionController = (currentPage: number) => {
    const localActionController = { ...defaultActionController }

    if (!pageCount || pageCount === 1) {
      localActionController.disableAllActions = true
    } else if (currentPage === 1) {
      localActionController.disablePreviousActions = true
    } else if (currentPage === pageCount) {
      localActionController.disableNextActions = true
    }

    setActionController(localActionController)
  }

  const firstPaginateAction = () => {
    handleActionController(1)
    setCurrentPage(1)
    callbackGetPageData(1)
  }

  const previousPaginateAction = () => {
    const page = currentPage - 1
    handleActionController(page)
    setCurrentPage(page)
    callbackGetPageData(page)
  }

  const nextPaginateAction = () => {
    const page = currentPage + 1
    handleActionController(page)
    setCurrentPage(page)
    callbackGetPageData(page)
  }

  const lastPaginateAction = () => {
    if (pageCount && !isNaN(pageCount)) {
      handleActionController(pageCount)
      setCurrentPage(pageCount)
      callbackGetPageData(pageCount)
    }
  }

  useEffect(() => {
    handleActionController(1)
  }, [pageCount])

  return {
    ...actionController,
    firstPaginateAction,
    previousPaginateAction,
    nextPaginateAction,
    lastPaginateAction,
  }
}

export default usePagination

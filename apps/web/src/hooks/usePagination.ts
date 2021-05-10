import { useEffect, useState } from 'react'

import {
  ConfigurationActionsProps,
  PaginationActionsProps,
} from 'src/components/Pagination'
import {
  getPagingQueryParameters,
  PagingQueryParameters,
} from 'src/helpers/pagination'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

const defaultConfigurationActions: ConfigurationActionsProps = {
  disableAllActions: false,
  disablePreviousActions: false,
  disableNextActions: false,
  hideFirstAndLastButton: false,
}

const usePagination = (pageCount: number | null): PaginationActionsProps => {
  const [configurationActions, setConfigurationActions] = useState<
    ConfigurationActionsProps
  >(defaultConfigurationActions)
  const { navigate, location }: NavigateHistoryProps = useLocation()

  const urlSearchParams: URLSearchParams = new URLSearchParams(location.search)

  const pagingQueryParameters: PagingQueryParameters = getPagingQueryParameters(
    urlSearchParams
  )

  const getPathNameWithoutTheLastSlash = () => {
    return location.pathname.replace(/\/$/, '')
  }

  const navigateToPagination = (page: number, perPage?: number) => {
    if (Number(page) && urlSearchParams) {
      urlSearchParams.set('page', `${page}`)
      if (perPage && Number(perPage)) {
        urlSearchParams.set('per_page', `${perPage}`)
      }
      const queryParam = urlSearchParams.toString()
      const urlPathName = getPathNameWithoutTheLastSlash()
      navigate(`${urlPathName}?${queryParam}`)
    }
  }

  const handleConfigurationActions = (currentPage: number) => {
    const action = { ...defaultConfigurationActions }

    if (!pageCount || pageCount === 1) {
      action.disableAllActions = true
    } else if (currentPage === 1) {
      action.disablePreviousActions = true
    } else if (currentPage === pageCount) {
      action.disableNextActions = true
    }

    setConfigurationActions(action)
  }

  const firstPaginateAction = () => {
    handleConfigurationActions(1)
    navigateToPagination(1, pagingQueryParameters?.perPage)
  }

  const previousPaginateAction = () => {
    if (pagingQueryParameters.page > 1) {
      const page = pagingQueryParameters.page - 1
      handleConfigurationActions(page)
      navigateToPagination(page, pagingQueryParameters?.perPage)
    }
  }

  const nextPaginateAction = () => {
    const page = pagingQueryParameters.page + 1
    handleConfigurationActions(page)
    navigateToPagination(page, pagingQueryParameters?.perPage)
  }

  const lastPaginateAction = () => {
    if (pageCount && !isNaN(pageCount)) {
      handleConfigurationActions(pageCount)
      navigateToPagination(pageCount, pagingQueryParameters?.perPage)
    }
  }

  useEffect(() => {
    handleConfigurationActions(pagingQueryParameters.page)
  }, [pageCount])

  return {
    ...configurationActions,
    firstPaginateAction,
    previousPaginateAction,
    nextPaginateAction,
    lastPaginateAction,
  }
}

export default usePagination

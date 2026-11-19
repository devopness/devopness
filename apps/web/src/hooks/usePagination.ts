import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

const getUrlParam = (param: string) => {
  // TEMPORARY WORKAROUND: Use window.location.search directly during migration.
  // Works with both Reach Router and TanStack Router since it reads the browser's actual URL.
  //
  // TODO (Post-Migration Cleanup):
  // Once all routes are migrated to TanStack Router and Reach Router is removed:
  // 1. Replace this entire usePagination hook with TanStack Router's native pagination
  // 2. Use `validateSearch` in route definitions to define search param schema:
  //    ```typescript
  //    validateSearch: (search) => ({ page: Number(search?.page ?? 1) })
  //    ```
  // 3. Use `useSearch({ from: '/route/path/' })` in components for type-safe access
  // 4. Use `useNavigate()` with search params: `navigate({ search: { page: 2 } })`
  // 5. Remove this custom usePagination hook entirely
  //
  // Benefits of TanStack Router approach:
  // - Type-safe search params with autocomplete
  // - No manual URLSearchParams parsing
  // - Automatic serialization/deserialization
  // - Better integration with router state
  const search = new URLSearchParams(window.location.search)
  return search.get(param)
}
const getPathNameWithoutTheLastSlash = (path: string) => path.replace(/\/$/, '')

export interface UsePaginationProps {
  ignoreUrlParams?: boolean
}

/**
 * TEMPORARY HYBRID PAGINATION HOOK
 *
 * This hook supports pagination during the Reach Router → TanStack Router migration.
 * It uses window.location directly to work with both routing systems.
 *
 * TODO (Phase 5C - Post-Migration Cleanup):
 * Once Reach Router is fully removed, replace this entire hook with TanStack Router's
 * native search param handling. See TODO comment in getUrlParam() for migration guide.
 */
export const usePagination = (props?: UsePaginationProps) => {
  const shouldUpdatePageUrlParam = !props?.ignoreUrlParams
  const [pageCount, setPageCount] = useState<number | null>(null)
  const tanStackNavigate = useNavigate()
  // Read the hash from the browser URL instead of `useLocation()` because this
  // hook is shared by components and tests that do not always run inside a
  // `RouterProvider`. Using the router hook here would make pagination fail in
  // those cases, while `window.location.hash` still preserves the active tab.
  const currentHash =
    typeof window !== 'undefined'
      ? window.location.hash.replace('#', '') || undefined
      : undefined

  const navigate = (path: string) => {
    const [pathname, search] = path.split('?')
    const searchParams = search ? new URLSearchParams(search) : undefined
    const searchObject = searchParams
      ? {
          page: parseInt(searchParams.get('page') || '1', 10),
        }
      : undefined
    tanStackNavigate({
      to: pathname,
      search: searchObject,
      hash: currentHash,
    })
  }
  const [currentPage, setCurrentPage] = useState<number | null>(
    parseInt(getUrlParam('page') || '') || null
  )
  const getPageParams = (page: number | null) => `?page=${page}`

  useEffect(() => {
    const urlPageParam = getUrlParam('page')
    if (urlPageParam) {
      if (parseInt(urlPageParam) <= 0 || !parseInt(urlPageParam)) {
        shouldUpdatePageUrlParam &&
          navigate(
            getPathNameWithoutTheLastSlash(window.location.pathname) +
              getPageParams(1)
          )
      }
    }
    setCurrentPage(urlPageParam ? parseInt(urlPageParam) : 1)
  }, [
    // TEMPORARY: Listen to window.location.search during migration
    // TODO (Phase 5C): After migration, use TanStack's useSearch() hook instead
    typeof window !== 'undefined' ? window.location.search : null,
  ])

  const onPrevious = () => {
    if (typeof currentPage === 'number') {
      setCurrentPage((page) => (typeof page === 'number' ? page - 1 : null))
      shouldUpdatePageUrlParam &&
        navigate(
          getPathNameWithoutTheLastSlash(window.location.pathname) +
            getPageParams(currentPage - 1)
        )
    }
  }

  const onNext = () => {
    if (typeof currentPage === 'number') {
      setCurrentPage((page) => (typeof page === 'number' ? page + 1 : null))
      shouldUpdatePageUrlParam &&
        navigate(
          getPathNameWithoutTheLastSlash(window.location.pathname) +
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
        getPathNameWithoutTheLastSlash(window.location.pathname) +
          getPageParams(page)
      )
    setCurrentPage(page)
  }
  // Validate that current page is not greater than total page count
  // This handles edge cases like:
  // - User manually enters ?page=12345 in URL when there are only 5 pages
  // - Items are deleted and page count decreases, making current page invalid
  useEffect(() => {
    if (currentPage && pageCount !== null && pageCount > 0) {
      const urlPageParam = getUrlParam('page')
      const urlPage = urlPageParam ? parseInt(urlPageParam) : 1
      const isCurrentPageInvalid = currentPage > pageCount

      // Only redirect if:
      // 1. Current page exceeds page count
      // 2. URL param matches currentPage (not mid-navigation)
      // This prevents false positives during normal pagination
      if (isCurrentPageInvalid && urlPage === currentPage) {
        shouldUpdatePageUrlParam &&
          navigate(getPathNameWithoutTheLastSlash(window.location.pathname))
      }
    }
  }, [pageCount, currentPage])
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

export interface PagingQueryParameters {
  page: number
  perPage?: number
}

export const getPagingQueryParameters = (searchParams: URLSearchParams) => {
  const pageParam = searchParams.get('page')?.toString()
  const pageToNumber = Number(pageParam)
  const perPageParam = searchParams.get('per_page')?.toString()
  const perPageToNumber = Number(perPageParam)

  let pagination: PagingQueryParameters = {
    page: 1,
  }

  if (pageToNumber) {
    pagination = {
      ...pagination,
      page: pageToNumber,
    }
  }
  if (perPageToNumber) {
    pagination = {
      ...pagination,
      perPage: perPageToNumber,
    }
  }

  return pagination
}

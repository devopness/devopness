import { get } from 'lodash'
import { useLocation } from 'react-router'

export const useSearchTerm = () => {
  const { search } = useLocation()
  const searchParams = Object.fromEntries(new URLSearchParams(search))
  const searchTerm = get(searchParams, 'term')

  return { searchTerm }
}

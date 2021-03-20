import { useLocation } from '@reach/router'

const useQuery = () => new URLSearchParams(useLocation().search)

export default useQuery

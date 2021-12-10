
import { useEffect } from 'react'
import useLocation, { NavigateHistoryProps } from './useLocation'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import { Route } from 'src/hooks/useNavigationOptions'

const useSwrUtils = () => {
  const { setBreadcrumb } = useBreadcrumb()
  const { location }: NavigateHistoryProps = useLocation()

  const pathName: string = location.pathname
  useEffect(() => {
    setBreadcrumb([])
  }, [pathName])

  return {
    onSuccess: (routeOptions: Route[]): void => {
      const routesRegex = routeOptions.map(({ regex }) => regex)
      const isCurrentRoute = routesRegex.some((regex) => pathName.match(regex))
      if (isCurrentRoute) setBreadcrumb(routeOptions)
    },
  }
}

export default useSwrUtils

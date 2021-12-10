import { useState, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from './useLocation'
import useNavigationOptions, {
  defaultNavigation,
  Route,
} from './useNavigationOptions'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

const useNavigate = (): Route => {
  const [navigation, setNavigation] = useState<Route>(defaultNavigation)

  const { location }: NavigateHistoryProps = useLocation()
  const navigationOptions: Route[] = useNavigationOptions()
  const { currentBreadcrumb } = useBreadcrumb()

  function handleNavigation() {
    const pathName: string = location.pathname

    const currentNavigation: Route | undefined = [
      ...currentBreadcrumb,
      ...navigationOptions
    ].find((navigationOption: Route) => {
      return pathName.match(navigationOption.regex)
    })
    if (currentNavigation) {
      setNavigation(currentNavigation)
    }
  }

  useEffect(function handleLocationChange() {
    handleNavigation()
  }, [location, navigationOptions])

  return navigation
}

export default useNavigate

import { useState, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from './useLocation'
import useNavigationOptions, {
  defaultNavigation,
  Route,
} from './useNavigationOptions'

const useNavigate = (): Route => {
  const [navigation, setNavigation] = useState<Route>(defaultNavigation)

  const { location }: NavigateHistoryProps = useLocation()
  const navigationOptions: Route[] = useNavigationOptions()

  function handleNavigation () {
    const pathname: string = location.pathname

    let currentNavigation: Route | undefined = navigationOptions.find((navigationOption: Route) => {
      return pathname.match(navigationOption.regex)
    })

    if (currentNavigation) {
      setNavigation(currentNavigation)
    }
  }

  useEffect(function handleLocationChange () {
    handleNavigation()
  }, [location, navigationOptions])

  return navigation
}

export default useNavigate

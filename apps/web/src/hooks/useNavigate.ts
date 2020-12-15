import { useState, useCallback, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from './useLocation'
import useNavigationOptions, {
  defaultNavigation,
  Route,
} from './useNavigationOptions'

const useNavigate = (): Route => {
  const [navigation, setNavigation] = useState<Route>(defaultNavigation)

  const { location }: NavigateHistoryProps = useLocation()
  const navigationOptions: readonly Route[] = useNavigationOptions()

  const handleNavigation = useCallback((): void => {
    const pathname: string = location.pathname
    let currentNavigation: Route | undefined = navigationOptions.find((navigationOption: Route) => {
      return pathname.match(navigationOption.regex)
    })

    if (currentNavigation) {
      setNavigation(currentNavigation)
    }
  }, [navigation, navigationOptions])

  useEffect(() => {
    handleNavigation()
  }, [navigationOptions])

  return navigation
}

export default useNavigate

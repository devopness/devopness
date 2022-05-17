import { useState, useEffect } from 'react'

import useLocation, { NavigateHistoryProps } from './useLocation'
import useNavigationOptions, {
  defaultNavigation,
  Route,
} from './useNavigationOptions'
import useBreadcrumbGeneration from 'src/hooks/useBreadcrumbGeneration'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

const useNavigate = (): Route => {
  const [navigation, setNavigation] = useState<Route>(defaultNavigation)
  useBreadcrumbGeneration()

  const { location }: NavigateHistoryProps = useLocation()
  const navigationOptions: Route[] = useNavigationOptions()
  const { currentBreadcrumb, setBreadcrumbValidating } = useBreadcrumb()

  function handleNavigation() {
    const pathName: string = location.pathname

    // TODO: This is a temporary solution to generate breadcrumb
    // when all the current breadcrumb become available in the redux state
    // it gonna be no longer needed
    const currentNavigation: Route | undefined = navigationOptions.find(
      (navigationOption: Route) => {
        return pathName.match(navigationOption?.regex)
      }
    )
    if (currentNavigation) {
      setNavigation(currentNavigation)
    } else if (currentBreadcrumb?.meta?.breadcrumbs) {
      const breadcrumbIsCurrentRoute = pathName.match(currentBreadcrumb.regex)
      breadcrumbIsCurrentRoute && setNavigation(currentBreadcrumb)
    }
  }
  useEffect(() => {
    handleNavigation()
  }, [location, navigationOptions])

  useEffect(() => {
    currentBreadcrumb?.meta?.breadcrumbs && setNavigation(currentBreadcrumb)
  }, [currentBreadcrumb?.meta?.breadcrumbs])

  useEffect(() => {
    setBreadcrumbValidating(false)
  }, [location])

  return navigation
}

export default useNavigate

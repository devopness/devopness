import { useEffect } from 'react'

import {
  Route,
} from './'

import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useLocation from 'src/hooks/useLocation'

const routeOptions: Route = {
  regex: '/404[/]?$',
  meta: {
    breadcrumbs: [],
    subcrumbs: [
      {
        label: 'Page not found',
        list: [],
      },
    ],
    submenuButtons: [],
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
  },
}

export const useNotFoundBreadcrumb = () => {
  const { location } = useLocation()

  const { setBreadcrumb } = useBreadcrumb()
  useEffect(() => {
    const currentOptions = location.pathname.match(routeOptions.regex)
    if (currentOptions) {
      setBreadcrumb({ ...routeOptions, path: location.pathname })
    }
  }, [location])
  return null
}

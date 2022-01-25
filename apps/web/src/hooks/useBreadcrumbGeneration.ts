import { useRoutes } from 'src/redux/routes'
import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'

const useBreadcrumbGeneration = () => {
  const { routes: { params } } = useRoutes()
  useEnvironmentBreadcrumb(params || {})
  useActionBreadcrumb(params || {})
  return null
}

export default useBreadcrumbGeneration

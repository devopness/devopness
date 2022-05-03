import { useRoutes } from 'src/redux/routes'
import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useApplicationBreadcrumb } from 'src/hooks/breadcrumb/application'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'

const useBreadcrumbGeneration = () => {
  const {
    routes: { params },
  } = useRoutes()
  useEnvironmentBreadcrumb(params || {})
  useActionBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  useApplicationBreadcrumb(params || {})
  return null
}

export default useBreadcrumbGeneration

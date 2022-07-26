import { useRoutes } from 'src/redux/routes'
import useProfile from 'src/services/hooks/profile'
import useLocation from 'src/hooks/useLocation'

import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useApplicationBreadcrumb } from 'src/hooks/breadcrumb/application'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { useNotFoundBreadcrumb } from 'src/hooks/breadcrumb/notFound'
import { useSshKeysBreadcrumb } from 'src/hooks/breadcrumb/sshKeys'
import { useServersBreadcrumb } from 'src/hooks/breadcrumb/servers'

import { breadcrumbFetchOptions } from 'src/hooks/breadcrumb'
const useBreadcrumbGeneration = () => {
  const {
    routes: { params },
  } = useRoutes()
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { location } = useLocation()

  useEnvironmentBreadcrumb(params || {})
  useActionBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  useApplicationBreadcrumb(params || {})
  useNotFoundBreadcrumb()
  useSshKeysBreadcrumb(params || {})
  useServersBreadcrumb(params || {}, profile, location)
  return null
}

export default useBreadcrumbGeneration

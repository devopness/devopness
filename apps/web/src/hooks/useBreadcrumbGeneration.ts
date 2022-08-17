import { useRoutes } from 'src/redux/routes'

import useProfile from 'src/services/hooks/profile'
import useLocation from 'src/hooks/useLocation'
import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useServiceBreadcrumb } from 'src/hooks/breadcrumb/service'
import { useApplicationBreadcrumb } from 'src/hooks/breadcrumb/application'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { useNotFoundBreadcrumb } from 'src/hooks/breadcrumb/notFound'
import { useSshKeysBreadcrumb } from 'src/hooks/breadcrumb/sshKeys'
import { useNetworkRuleBreadcrumb } from 'src/hooks/breadcrumb/networkRule'
import { useCronJobBreadcrumb } from 'src/hooks/breadcrumb/cronJob'
import { useDaemonsBreadcrumb } from 'src/hooks/breadcrumb/daemon'
import { useProjectsBreadcrumb } from 'src/hooks/breadcrumb/projects'
import { useSourceProviderBreadcrumb } from 'src/hooks/breadcrumb/sourceProvider'
import { useCloudProviderBreadcrumb } from 'src/hooks/breadcrumb/cloudProvider'

import { useServersBreadcrumb } from 'src/hooks/breadcrumb/servers'

import { breadcrumbFetchOptions } from './breadcrumb'

const useBreadcrumbGeneration = () => {
  const {
    routes: { params },
  } = useRoutes()
  const { location } = useLocation()
  const { profile } = useProfile(breadcrumbFetchOptions)

  useActionBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  useProjectsBreadcrumb(params || {}, location)
  useEnvironmentBreadcrumb(params || {}, profile, location)
  useSourceProviderBreadcrumb(params || {}, profile, location)
  useApplicationBreadcrumb(params || {}, profile, location)
  useNetworkRuleBreadcrumb(params || {}, profile, location)
  useSshKeysBreadcrumb(params || {}, profile, location)
  useCloudProviderBreadcrumb(params || {}, profile, location)
  useServiceBreadcrumb(params || {}, profile, location)
  useCronJobBreadcrumb(params || {}, profile, location)
  useDaemonsBreadcrumb(params || {}, profile, location)
  useServersBreadcrumb(params || {}, profile, location)
  useNotFoundBreadcrumb()

  return null
}

export default useBreadcrumbGeneration

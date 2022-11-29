import { breadcrumbFetchOptions } from './breadcrumb'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { useApplicationBreadcrumb } from 'src/hooks/breadcrumb/application'
import { useBillingBreadcrumb } from 'src/hooks/breadcrumb/billing'
import { useCloudProviderBreadcrumb } from 'src/hooks/breadcrumb/cloudProvider'
import { useCronJobBreadcrumb } from 'src/hooks/breadcrumb/cronJob'
import { useDaemonsBreadcrumb } from 'src/hooks/breadcrumb/daemon'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useNetworkRuleBreadcrumb } from 'src/hooks/breadcrumb/networkRule'
import { useNotFoundBreadcrumb } from 'src/hooks/breadcrumb/notFound'
import { useProjectsBreadcrumb } from 'src/hooks/breadcrumb/projects'
import { useRoleBreadcrumb } from 'src/hooks/breadcrumb/roles'
import { useServersBreadcrumb } from 'src/hooks/breadcrumb/servers'
import { useServiceBreadcrumb } from 'src/hooks/breadcrumb/service'
import { useSourceProviderBreadcrumb } from 'src/hooks/breadcrumb/sourceProvider'
import { useSshKeysBreadcrumb } from 'src/hooks/breadcrumb/sshKeys'
import { useTeamInvitationBreadcrumb } from 'src/hooks/breadcrumb/teamInvitation'
import { useTeamMemberBreadcrumb } from 'src/hooks/breadcrumb/teamMember'
import { useTeamBreadcrumb } from 'src/hooks/breadcrumb/teams'
import useLocation from 'src/hooks/useLocation'
import { useRoutes } from 'src/redux/routes'
import useProfile from 'src/services/hooks/profile'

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
  useTeamBreadcrumb(params || {}, profile, location)
  useRoleBreadcrumb(params || {}, profile, location)
  useTeamInvitationBreadcrumb(profile, location)
  useTeamMemberBreadcrumb(params || {}, profile, location)
  useBillingBreadcrumb(profile, location)
  useNotFoundBreadcrumb()

  return null
}

export default useBreadcrumbGeneration

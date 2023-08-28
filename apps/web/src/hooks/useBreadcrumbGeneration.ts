import { useNetworkBreadcrumb } from './breadcrumb/networks'
import { ResourceTypes } from 'src/constants/resourceTypes'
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
import type { Params } from 'src/redux/routes/reducer'
import useProfile from 'src/services/hooks/profile'

const useBreadcrumbGeneration = () => {
  const {
    routes: { params },
  } = useRoutes()
  const { location } = useLocation()
  const { profile } = useProfile({ revalidateOnFocus: false })
  const filterParams = (
    params: Params | null,
    expectedResources: {
      collection?: string
      resourceType?: string
      subResourceType?: string
    }
  ): Params => {
    if (
      params?.collection !== expectedResources?.collection &&
      params?.collection
    ) {
      return {
        ...params,
        collectionId: undefined,
        resourceId: undefined,
        subResourceId: undefined,
      }
    }

    if (
      (params?.resourceType || params?.resource) !==
        expectedResources?.resourceType &&
      (params?.resourceType || params?.resource)
    ) {
      return { ...params, resourceId: undefined, subResourceId: undefined }
    }

    if (
      params?.subResourceType !== expectedResources?.subResourceType &&
      params?.subResourceType
    ) {
      return { ...params, subResourceId: undefined }
    }

    return params || {}
  }

  useTeamBreadcrumb(
    filterParams(params, { collection: ResourceTypes.teams }),
    profile,
    location
  )
  useActionBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  useProjectsBreadcrumb(params || {}, location)
  useEnvironmentBreadcrumb(
    filterParams(params, { collection: ResourceTypes.environments }),
    profile,
    location
  )
  useSourceProviderBreadcrumb(params || {}, profile, location)
  useApplicationBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.applications,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useNetworkRuleBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes['network-rules'],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useNetworkBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.networks,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useSshKeysBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes['ssh-keys'],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useCloudProviderBreadcrumb(params || {}, profile, location)
  useServiceBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.services,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useCronJobBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.cronjobs,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useDaemonsBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.daemons,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useServersBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.environments,
      resourceType: ResourceTypes.servers,
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useTeamBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.teams,
    }),
    profile,
    location
  )
  useRoleBreadcrumb(
    filterParams(params, { collection: ResourceTypes.roles }),
    profile,
    location
  )
  useTeamInvitationBreadcrumb(profile, location)
  useTeamMemberBreadcrumb(
    filterParams(params, {
      collection: ResourceTypes.teams,
      resourceType: ResourceTypes.members,
    }),
    profile,
    location
  )
  useBillingBreadcrumb(profile, location)
  useNotFoundBreadcrumb()

  return null
}

export default useBreadcrumbGeneration

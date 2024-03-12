import { useMemo } from 'react'

import type { NavigateFn } from '@reach/router'
import { useNavigate } from '@reach/router'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { paths } from 'src/constants/routes'
import type { RouteParams as Params } from 'src/constants/routes'
import { comparePaths } from 'src/helpers/comparePaths'
import { breadcrumbFetchOptions, getStaticData } from 'src/hooks/breadcrumb'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { useApplicationBreadcrumb } from 'src/hooks/breadcrumb/application'
import { breadcrumb as billingBreadcrumbs } from 'src/hooks/breadcrumb/billing'
import { breadcrumb as cloudProviderBreadcrumbs } from 'src/hooks/breadcrumb/cloudProvider'
import { useCronJobBreadcrumb } from 'src/hooks/breadcrumb/cronJob'
import { useDaemonsBreadcrumb } from 'src/hooks/breadcrumb/daemon'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { useEnvironmentBreadcrumb } from 'src/hooks/breadcrumb/environment'
import { useNetworkRuleBreadcrumb } from 'src/hooks/breadcrumb/networkRule'
import { useNetworkBreadcrumb } from 'src/hooks/breadcrumb/networks'
import { useNotFoundBreadcrumb } from 'src/hooks/breadcrumb/notFound'
import { useProjectsBreadcrumb } from 'src/hooks/breadcrumb/projects'
import { useRoleBreadcrumb } from 'src/hooks/breadcrumb/roles'
import { useServersBreadcrumb } from 'src/hooks/breadcrumb/servers'
import { useServiceBreadcrumb } from 'src/hooks/breadcrumb/service'
import { breadcrumb as sourceProviderBreadcrumbs } from 'src/hooks/breadcrumb/sourceProvider'
import { useSshKeysBreadcrumb } from 'src/hooks/breadcrumb/sshKeys'
import { breadcrumb as teamInvitationsBreadcrumbs } from 'src/hooks/breadcrumb/teamInvitation'
import { useTeamBreadcrumb } from 'src/hooks/breadcrumb/teams'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import { useRoutes } from 'src/redux/routes'
import { useCredential } from 'src/services/hooks/credential'
import { useProfile } from 'src/services/hooks/profile'
import { useProject } from 'src/services/hooks/project'
import { useSourceProvider } from 'src/services/hooks/sourceProvider'
import { useSourceProvidersUrls } from 'src/services/hooks/sourceProvidersUrls'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
import int from 'src/utils/int'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const useBreadcrumbGeneration = () => {
  const {
    routes: { params },
  } = useRoutes()
  const { location } = useLocation()
  const { profile } = useProfile({ revalidateOnFocus: false })
  const filterParams = (
    params: Params | null,
    expectedResources: {
      collection?: Extract<
        DevopnessResourceTypePlural,
        'teams' | 'roles' | 'environments'
      >
      resourceTypes?: Array<
        | ResourceTypePlural
        | Extract<
            DevopnessResourceTypePlural,
            'pipelines' | 'variables' | 'files' | 'members'
          >
      >
      subResourceType?: string
    }
  ): Params => {
    if (
      isDefined(params?.collection) &&
      params.collection !== expectedResources?.collection
    ) {
      return {
        ...params,
        collectionId: undefined,
        resourceId: undefined,
        subResourceId: undefined,
      }
    }

    if (
      isDefined(params?.resourceType) &&
      !expectedResources?.resourceTypes?.includes(
        params.resourceType as (typeof expectedResources.resourceTypes)[number]
      )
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

  useActionBreadcrumb(params || {})
  useDeploymentBreadcrumb(params || {})
  useProjectsBreadcrumb(params || {}, location)
  useEnvironmentBreadcrumb(
    filterParams(params, { collection: 'environments' }),
    location
  )
  useApplicationBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'applications',
        'pipelines',
        'variables',
        'files',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useNetworkRuleBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'network-rules',
        'pipelines',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useNetworkBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'networks',
        'pipelines',
        'subnets',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useSshKeysBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'ssh-keys',
        'pipelines',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useServiceBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'services',
        'pipelines',
        'variables',
        'files',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useCronJobBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'cronjobs',
        'pipelines',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useDaemonsBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'daemons',
        'pipelines',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useServersBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'servers',
        'pipelines',
        'variables',
      ],
      subResourceType: params?.subResourceType,
    }),
    profile,
    location
  )
  useTeamBreadcrumb(
    filterParams(params, {
      collection: 'teams',
      resourceTypes: [
        'members',
      ],
    }),
    profile,
    location
  )
  useRoleBreadcrumb(
    filterParams(params, { collection: 'roles' }),
    profile,
    location
  )
  useNotFoundBreadcrumb()

  return null
}

type breadcrumbResourceType = Parameters<
  typeof getStaticData
>[0]['resourceType']

const BREADCRUMBS = cloudProviderBreadcrumbs.concat(
  sourceProviderBreadcrumbs,
  teamInvitationsBreadcrumbs,
  billingBreadcrumbs
)

function getResourceType(pathname: string): breadcrumbResourceType {
  const formattedPathname = pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname

  if (formattedPathname == '/projects') return 'projects'
  if (formattedPathname == '/profile/cloud-providers') return 'cloud-providers'
  if (formattedPathname == '/profile/source-providers')
    return 'source-providers'
  if (formattedPathname == '/profile/teams/invitations')
    return 'team-invitations'
  if (formattedPathname == '/profile/billing') return 'billings'

  return '' as breadcrumbResourceType
}

type UseBreadcrumbCoreProps = {
  resourceType: breadcrumbResourceType
  params: Params | null
  project: ReturnType<typeof useProject>['data']
  profile: ReturnType<typeof useProfile>['data']
  credential: ReturnType<typeof useCredential>['data']
  sourceProvider: ReturnType<typeof useSourceProvider>['data']
  userUrls: ReturnType<typeof useUserUrls>['data']
  providers: ReturnType<typeof useSourceProvidersUrls>['data']
  isProjectOwner: boolean
  navigate: NavigateFn
}

/**
 * `useBreadcrumb` core functionalities, created for testing purposes
 */
function useBreadcrumbCore({
  resourceType,
  params,
  project,
  profile,
  isProjectOwner,
  navigate,
  credential,
  sourceProvider,
  providers,
  userUrls,
}: UseBreadcrumbCoreProps) {
  const userSettingsResources: readonly breadcrumbResourceType[] = [
    'cloud-providers',
    'source-providers',
    'team-invitations',
    'billings',
  ] as const

  const staticData = getStaticData({
    resourceType,
    project,
    ownerName: profile?.name,
    isProjectOwner:
      userSettingsResources.includes(resourceType) || isProjectOwner,
  })

  const currentBreadcrumb = BREADCRUMBS.find(({ regex: route }) =>
    window.location.pathname.match(route)
  )
  const generatedBreadcrumb = useMemo(
    () =>
      currentBreadcrumb?.generate({
        staticData,
        project,
        navigate,
        userUrls,
        credentialId: params?.credentialId ?? '',
        credentialName: credential?.name ?? 'Credential',
        sourceProviderId: params?.sourceProviderId ?? '',
        sourceProviderUserNickname:
          sourceProvider?.provider_user_nickname ?? 'Nickname',
        sourceProviderConnectUrls: providers,
        projectId: params?.projectId ?? '',
        projectName: project?.name ?? 'Project',
        environment: undefined,
        environmentId: '',
        teamId: '',
        environmentName: '',
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      currentBreadcrumb,
      params,
      project,
      credential,
      sourceProvider,
      providers,
      userUrls,
      staticData,
    ]
  )

  return {
    data: generatedBreadcrumb,
    isLoading: !isDefined(generatedBreadcrumb),
  }
}

const SOURCE_PROVIDER_URLS_PATHS = paths.profile['source-provider-urls']
  .summary as unknown as TypeGuardReadonlyArray<
  (typeof paths.profile)['source-provider-urls']['summary'][number]
>

const USER_URLS_PATHS = paths.profile['billing']
  .summary as unknown as TypeGuardReadonlyArray<
  (typeof paths.profile)['billing']['summary'][number]
>

function useBreadcrumb() {
  /** call old hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  useBreadcrumbGeneration()

  const resourceType = getResourceType(location.pathname)

  const navigate = useNavigate()
  const {
    routes: { params },
  } = useRoutes()

  const { data: project } = useProject(
    int(params?.projectId),
    breadcrumbFetchOptions
  )
  const { data: userUrls } = useUserUrls({
    shouldFetch: USER_URLS_PATHS.map((expected) =>
      comparePaths(expected, location.pathname)
    ).some(Boolean),
    options: breadcrumbFetchOptions,
  })
  const { data: isProjectOwner } = useIsProjectOwner()
  const { profile } = useProfile({ revalidateOnFocus: false })
  const { data: credential } = useCredential(
    int(params?.credentialId),
    breadcrumbFetchOptions
  )
  const { data: providers } = useSourceProvidersUrls({
    shouldFetch: SOURCE_PROVIDER_URLS_PATHS.map((expected) =>
      comparePaths(expected, location.pathname)
    ).some(Boolean),
  })
  const { sourceProvider } = useSourceProvider(
    int(params?.sourceProviderId),
    breadcrumbFetchOptions
  )
  const result = useBreadcrumbCore({
    resourceType,
    params,
    project,
    profile,
    credential,
    sourceProvider,
    userUrls,
    providers,
    isProjectOwner,
    navigate,
  })
  return result
}

export { getResourceType, useBreadcrumbCore, useBreadcrumb }

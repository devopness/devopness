import { useMemo } from 'react'

import { useStaticResourceType } from '@hooks/static'
import type { NavigateFn } from '@reach/router'
import { useNavigate } from '@reach/router'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { paths } from 'src/constants/routes'
import type { RouteParams as Params } from 'src/constants/routes'
import { comparePaths } from 'src/helpers/comparePaths'
import {
  getLastResourceTypeFromUrl,
  getResourceTypeFromUrl,
} from 'src/helpers/resourceType'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import {
  breadcrumbFetchOptions,
  getPipelineIdFromParams,
  getStaticData,
} from 'src/hooks/breadcrumb'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import {
  getVariableIdFromParams,
  useApplicationBreadcrumb,
} from 'src/hooks/breadcrumb/application'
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
import { createBreadcrumbForResourceType } from 'src/hooks/breadcrumb/utils'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import type { UseResourceData } from 'src/hooks/useResource'
import { useRoutes } from 'src/redux/routes'
import { useCredential } from 'src/services/hooks/credential'
import { useEnvironment } from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import { useProfile } from 'src/services/hooks/profile'
import { useProject } from 'src/services/hooks/project'
import { useSourceProvider } from 'src/services/hooks/sourceProvider'
import { useSourceProvidersUrls } from 'src/services/hooks/sourceProvidersUrls'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { getResourceName } from 'src/utils/resourceType'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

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

/**
 * List of resource types to create breadcrumb from generic template
 *
 * TODO: after migrating all resourceType breadcrumbs to use this helper
 *
 * this variable can be replaced with environmentResourceTypePluralOptions
 *
 * @see {src/constants/resourceTypes.ts:environmentResourceTypePluralOptions}
 */
const resourceTypePluralList = [] as const satisfies ResourceTypePlural[]

const BREADCRUMBS = cloudProviderBreadcrumbs.concat(
  sourceProviderBreadcrumbs,
  teamInvitationsBreadcrumbs,
  billingBreadcrumbs,
  resourceTypePluralList
    .map((resourceTypePlural) =>
      createBreadcrumbForResourceType(resourceTypePlural)
    )
    .reduce(
      (resourceTypeBreadcrumbs, breadcrumb) =>
        resourceTypeBreadcrumbs.concat(breadcrumb),
      []
    )
)

function getResourceType(pathname: string) {
  const formattedPathname = pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname

  if (formattedPathname === '/profile/billing') return 'billings'

  const resourceType = getLastResourceTypeFromUrl()

  if (isDefined(resourceType)) {
    return resourceType
  }

  if (formattedPathname == '/projects') return 'projects'
  if (formattedPathname == '/profile/cloud-providers') return 'cloud-providers'
  if (formattedPathname == '/profile/source-providers')
    return 'source-providers'
  if (formattedPathname == '/profile/teams/invitations')
    return 'user-team-invitations'

  return '' as breadcrumbResourceType
}

type UseBreadcrumbCoreProps = {
  resourceType: breadcrumbResourceType
  supportedOperations: Parameters<
    BreadcrumbGenerator['generate']
  >[0]['supportedOperations']
  params: Params | null
  project: ReturnType<typeof useProject>['data']
  environment: ReturnType<typeof useEnvironment>['data']
  profile: ReturnType<typeof useProfile>['data']
  credential: ReturnType<typeof useCredential>['data']
  sourceProvider: ReturnType<typeof useSourceProvider>['data']
  userUrls: ReturnType<typeof useUserUrls>['data']
  providers: ReturnType<typeof useSourceProvidersUrls>['data']
  variable: ReturnType<typeof useVariable>['data']
  pipeline: ReturnType<typeof usePipeline>['data'] | undefined
  resource: UseResourceData | undefined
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
  environment,
  profile,
  pipeline,
  resource,
  variable,
  isProjectOwner,
  navigate,
  credential,
  sourceProvider,
  providers,
  userUrls,
  supportedOperations,
}: UseBreadcrumbCoreProps) {
  const userSettingsResources: readonly breadcrumbResourceType[] = [
    'cloud-providers',
    'source-providers',
    'user-team-invitations',
    'billings',
  ] as const

  const staticData = getStaticData({
    resourceType,
    project,
    environment,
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
        supportedOperations,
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
        resourceName: getResourceName(resource) ?? 'Resource',
        settingNames: {
          pipelines: pipeline?.name ?? 'Pipeline',
          files: variable?.key ?? 'Configuration file',
          variables: variable?.key ?? 'Variable',
        },
        environment,
        environmentId: params?.environmentId ?? '',
        environmentName: environment?.name ?? 'Environment',
        teamId: '',
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      currentBreadcrumb,
      supportedOperations,
      environment,
      pipeline?.name,
      resource,
      variable?.key,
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
  const { data: environment } = useEnvironment(
    int(params?.environmentId),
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
  const pipelineId = getPipelineIdFromParams({ params: params ?? {} })
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const variableId = getVariableIdFromParams({ params: params ?? {} })
  const { data: variable } = useVariable({ variableId: int(variableId) })
  const resourceTypeFromUrl = getResourceTypeFromUrl(location.pathname)
  const resourceTypePluralFromUrl = resourceTypeFromUrl
    ? `${resourceTypeFromUrl}s`
    : ''
  const resourceIdFromUrl = location.pathname
    .split(`${resourceTypePluralFromUrl}/`)
    .at(1)
    ?.split('/')
    .at(0)
  const resources = useResource({
    resourceType: resourceTypePluralFromUrl,
    resourceId: int(resourceIdFromUrl),
  })
  const resource = isObjectKeyValidator(resources)(resourceTypePluralFromUrl)
    ? resources[resourceTypePluralFromUrl].data
    : undefined

  const { data: staticResourceTypeData } = useStaticResourceType(
    resourceTypePluralFromUrl
  )

  /**
   * List with all supported resource type operations
   */
  const supportedOperations = (staticResourceTypeData?.supported_operations
    .map(({ operation }) => operation)
    .filter(isDefined) ?? []) as UseBreadcrumbCoreProps['supportedOperations']

  const result = useBreadcrumbCore({
    resourceType,
    params,
    project,
    environment,
    profile,
    variable,
    resource,
    pipeline,
    credential,
    sourceProvider,
    userUrls,
    providers,
    isProjectOwner,
    navigate,
    supportedOperations,
  })
  return result
}

export { getResourceType, useBreadcrumbCore, useBreadcrumb }

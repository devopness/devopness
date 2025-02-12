import { useMemo } from 'react'

import { useStaticResourceType } from '@hooks/static'
import type { NavigateFn } from '@reach/router'
import { useNavigate } from '@reach/router'
import startCase from 'lodash/startCase'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  environmentResourceTypePluralOptions,
  resourceTypeHumanReadable as label,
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
  getVariableIdFromParams,
  getStaticData,
  getEnvironmentIdFromParams,
  getPipelineStepIdFromParams,
} from 'src/hooks/breadcrumb'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { breadcrumb as billingBreadcrumbs } from 'src/hooks/breadcrumb/billing'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { breadcrumb as environmentBreadcrumbs } from 'src/hooks/breadcrumb/environment'
import { useNetworkBreadcrumb as useSubnetBreadcrumb } from 'src/hooks/breadcrumb/networks'
import { breadcrumb as projectBreadcrumbs } from 'src/hooks/breadcrumb/projects'
import { breadcrumb as roleBreadcrumbs } from 'src/hooks/breadcrumb/roles'
import { breadcrumb as sourceProviderBreadcrumbs } from 'src/hooks/breadcrumb/sourceProvider'
import { breadcrumb as teamInvitationsBreadcrumbs } from 'src/hooks/breadcrumb/teamInvitation'
import { breadcrumb as teamBreadcrumbs } from 'src/hooks/breadcrumb/teams'
import { createBreadcrumbForResourceType } from 'src/hooks/breadcrumb/utils'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import type { UseResourceData } from 'src/hooks/useResource'
import { useRoutes } from 'src/redux/routes'
import { useEnvironment } from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { useProfile } from 'src/services/hooks/profile'
import { useProject } from 'src/services/hooks/project'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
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
  useSubnetBreadcrumb(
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
  return null
}

type breadcrumbResourceType = Parameters<
  typeof getStaticData
>[0]['resourceType']

const BREADCRUMBS = sourceProviderBreadcrumbs.concat(
  teamInvitationsBreadcrumbs,
  billingBreadcrumbs,
  projectBreadcrumbs,
  environmentBreadcrumbs,
  roleBreadcrumbs,
  teamBreadcrumbs,
  environmentResourceTypePluralOptions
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
  userUrls: ReturnType<typeof useUserUrls>['data']
  variable: ReturnType<typeof useVariable>['data']
  member: ReturnType<typeof useTeamMember>['data']
  pipeline: ReturnType<typeof usePipeline>['data'] | undefined
  pipelineStep: ReturnType<typeof usePipelineStep>['data']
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
  pipelineStep,
  resource,
  variable,
  member,
  isProjectOwner,
  navigate,
  userUrls,
  supportedOperations,
}: UseBreadcrumbCoreProps) {
  const userSettingsResources: readonly breadcrumbResourceType[] = [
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

  const resourceTypeFromUrl = getResourceTypeFromUrl(location.pathname)
  const resourceTypeFromUrlMapped =
    isDefined(resourceTypeFromUrl) &&
    isObjectKeyValidator(SUBRESOURCE_MAPPER)(resourceTypeFromUrl)
      ? SUBRESOURCE_MAPPER[resourceTypeFromUrl]
      : resourceTypeFromUrl
  const fallbackResourceName =
    isDefined(resourceTypeFromUrlMapped) &&
    isObjectKeyValidator(label)(resourceTypeFromUrlMapped)
      ? label[resourceTypeFromUrlMapped]
      : 'Resource'

  const currentBreadcrumb = BREADCRUMBS.find(({ regex: route }) =>
    window.location.pathname.match(route)
  )
  /**
   * Converts the last segment of the URL path into a human-readable operation name.
   *
   * For example:
   * - URL "/some/path/add-user" becomes "Add User"
   * - URL "/some/path/delete-item" becomes "Delete Item"
   *
   * @returns {string} The formatted operation name, or "Operation" if no path segment exists
   *
   * How it works:
   * 1. window.location.pathname - Gets the current URL path
   * 2. split('/') - Splits the path into segments using '/' as separator
   * 3. filter(Boolean) - Removes empty segments
   * 4. at(-1) - Gets the last segment
   * 5. replaceAll('-', ' ') - Replaces all dashes with spaces
   * 6. startCase() - Capitalizes first letter of each word
   * 7. ?? 'Operation' - Falls back to "Operation" if the path is empty/undefined
   */
  const resourceOperationFromUrl = startCase(
    window.location.pathname
      .split('/')
      .filter(Boolean)
      .at(-1)
      ?.replaceAll('-', ' ') ?? 'Operation'
  )
  const resourceOperation =
    pipeline?.operation_human_readable ?? resourceOperationFromUrl

  const generatedBreadcrumb = useMemo(
    () =>
      currentBreadcrumb?.generate({
        staticData,
        supportedOperations,
        project,
        navigate,
        userUrls,
        projectId: params?.projectId ?? '',
        projectName: project?.name ?? label.project,
        resourceName: getResourceName(resource) ?? fallbackResourceName,
        resourceOperation,
        settingNames: {
          pipeline: pipeline?.name ?? label.pipeline,
          step: pipelineStep?.name ?? label.step,
          file: variable?.key ?? label.file,
          variable: variable?.key ?? label.variable,
          member: member?.name ?? label.member,
        },
        isEnvironmentArchived:
          isDefined(resource) &&
          'is_archived' in resource &&
          resource.is_archived,
        environmentId: params?.environmentId ?? '',
        environmentName: environment?.name ?? 'Environment',
        isRolePredefined:
          isDefined(resource) &&
          'is_predefined' in resource &&
          !resource.is_predefined,
        isPipelineAutoGenerated:
          isDefined(pipeline) &&
          'auto_generated' in pipeline &&
          !!pipeline.auto_generated,
        isPipelineStepAutoGenerated: !!pipelineStep?.is_auto_generated,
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
      userUrls,
      staticData,
    ]
  )

  return {
    data: generatedBreadcrumb,
    isLoading: !isDefined(generatedBreadcrumb),
  }
}

const USER_URLS_PATHS = paths.profile['billing']
  .summary as unknown as TypeGuardReadonlyArray<
  (typeof paths.profile)['billing']['summary'][number]
>

const SUBRESOURCE_MAPPER = {
  invitation: 'team',
  member: 'team',
} satisfies {
  [key in NonNullable<ReturnType<typeof getResourceTypeFromUrl>>]?: NonNullable<
    NonNullable<ReturnType<typeof getResourceTypeFromUrl>>
  >
}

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
    int(getEnvironmentIdFromParams({ params })),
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
  const { data: pipeline } = usePipeline(
    int(getPipelineIdFromParams({ params })),
    breadcrumbFetchOptions
  )
  const { data: pipelineStep } = usePipelineStep({
    pipelineId: int(getPipelineIdFromParams({ params })),
    stepId: int(getPipelineStepIdFromParams({ params })),
    options: breadcrumbFetchOptions,
  })
  const { data: variable } = useVariable({
    variableId: int(getVariableIdFromParams({ params })),
    options: breadcrumbFetchOptions,
  })
  const resourceTypeFromUrl = getResourceTypeFromUrl(location.pathname)
  const resourceTypeFromUrlMapped =
    isDefined(resourceTypeFromUrl) &&
    isObjectKeyValidator(SUBRESOURCE_MAPPER)(resourceTypeFromUrl)
      ? SUBRESOURCE_MAPPER[resourceTypeFromUrl]
      : resourceTypeFromUrl
  const resourceTypePluralFromUrl = resourceTypeFromUrlMapped
    ? `${resourceTypeFromUrlMapped}s`
    : ''
  const resourceIdFromUrl = location.pathname
    .split(`${resourceTypePluralFromUrl}/`)
    .at(1)
    ?.split('/')
    .at(0)
  const resources = useResource({
    resourceTypePlural: resourceTypePluralFromUrl,
    resourceId: int(resourceIdFromUrl),
  })
  const resource = isObjectKeyValidator(resources)(resourceTypePluralFromUrl)
    ? resources[resourceTypePluralFromUrl].data
    : undefined

  const { data: staticResourceTypeData } = useStaticResourceType(
    resourceTypePluralFromUrl
  )
  const { data: teamMember } = useTeamMember(
    int(params?.teamId),
    int(params?.teamMemberId),
    breadcrumbFetchOptions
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
    member: teamMember,
    resource,
    pipeline,
    pipelineStep,
    userUrls,
    isProjectOwner,
    navigate,
    supportedOperations,
  })
  return result
}

export { getResourceType, useBreadcrumbCore, useBreadcrumb }

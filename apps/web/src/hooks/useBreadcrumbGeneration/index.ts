'use client'

import { useMemo } from 'react'
import { useParams, usePathname, useRouter } from 'next/navigation'
import { useStaticResourceType } from '@hooks/static'
import { useParams as useTanstackRouterParams } from '@tanstack/react-router'
import startCase from 'lodash/startCase'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  environmentResourceTypePluralOptions,
  resourceTypeHumanReadable as label,
} from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { paths } from 'src/constants/routes'
import { useRoutes } from 'src/context/routes.context'
import { comparePaths } from 'src/helpers/comparePaths'
import {
  getResourceIdFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import {
  breadcrumbFetchOptions,
  getEnvironmentIdFromParams,
  getPipelineIdFromParams,
  getPipelineStepIdFromParams,
  getStaticData,
  getVariableIdFromParams,
} from 'src/hooks/breadcrumb'
import { useActionBreadcrumb } from 'src/hooks/breadcrumb/action'
import { breadcrumb as apiTokensBreadcrumbs } from 'src/hooks/breadcrumb/apiTokens'
import { breadcrumb as billingBreadcrumbs } from 'src/hooks/breadcrumb/billing'
import { useDeploymentBreadcrumb } from 'src/hooks/breadcrumb/deployment'
import { breadcrumb as environmentBreadcrumbs } from 'src/hooks/breadcrumb/environment'
import { useNetworkBreadcrumb as useSubnetBreadcrumb } from 'src/hooks/breadcrumb/networks'
import { breadcrumb as oauthAuthorizeBreadcrumbs } from 'src/hooks/breadcrumb/oauthAuthorize'
import { breadcrumb as organizationsBreadcrumbs } from 'src/hooks/breadcrumb/organizations'
import { breadcrumb as projectBreadcrumbs } from 'src/hooks/breadcrumb/projects'
import { breadcrumb as roleBreadcrumbs } from 'src/hooks/breadcrumb/roles'
import { breadcrumb as sourceProviderBreadcrumbs } from 'src/hooks/breadcrumb/sourceProvider'
import { breadcrumb as teamInvitationsBreadcrumbs } from 'src/hooks/breadcrumb/teamInvitation'
import { breadcrumb as teamBreadcrumbs } from 'src/hooks/breadcrumb/teams'
import { createBreadcrumbForResourceType } from 'src/hooks/breadcrumb/utils'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import type { UseResourceData } from 'src/hooks/useResource'
import { useResource } from 'src/hooks/useResource'
import { useEnvironment } from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { useProfile } from 'src/services/hooks/profile'
import { useProject } from 'src/services/hooks/project'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import { useUserToken } from 'src/services/hooks/user'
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
  const { profile } = useProfile({
    revalidateOnFocus: false,
  })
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
      return {
        ...params,
        resourceId: undefined,
        subResourceId: undefined,
      }
    }

    if (
      params?.subResourceType !== expectedResources?.subResourceType &&
      params?.subResourceType
    ) {
      return {
        ...params,
        subResourceId: undefined,
      }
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

const BREADCRUMBS = sourceProviderBreadcrumbs.concat(
  teamInvitationsBreadcrumbs,
  billingBreadcrumbs,
  projectBreadcrumbs,
  environmentBreadcrumbs,
  roleBreadcrumbs,
  teamBreadcrumbs,
  oauthAuthorizeBreadcrumbs,
  organizationsBreadcrumbs,
  apiTokensBreadcrumbs,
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

type UseBreadcrumbCoreProps = {
  supportedOperations: Parameters<
    BreadcrumbGenerator['generate']
  >[0]['supportedOperations']
  params: Params | null
  project: ReturnType<typeof useProject>['data']
  projectToken: ReturnType<typeof useProjectAPIToken>['data']
  userToken: ReturnType<typeof useUserToken>['data']
  environment: ReturnType<typeof useEnvironment>['data']
  profile: ReturnType<typeof useProfile>['data']
  userUrls: ReturnType<typeof useUserUrls>['data']
  variable: ReturnType<typeof useVariable>['data']
  member: ReturnType<typeof useTeamMember>['data']
  pipeline: ReturnType<typeof usePipeline>['data'] | undefined
  pipelineStep: ReturnType<typeof usePipelineStep>['data']
  resource: UseResourceData | undefined
  isProjectOwner: boolean
  // TODO: define a proper type for navigate after Tanstack Router migration is complete
  navigate: (url: string | URL) => void
  windowInstance: Window
  pathname?: string
}

/**
 * `useBreadcrumb` core functionalities, created for testing purposes
 */
function useBreadcrumbCore({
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
  projectToken,
  userToken,
  // We explicitly pass `windowInstance` as a param to avoid relying on the global `window.location`,
  // which cannot be mocked in recent versions of jsdom (see: https://github.com/jsdom/jsdom/issues/3492).
  // This adjustment was necessary to ensure the hook could be reliably tested without environment hacks.
  windowInstance,
  pathname,
}: UseBreadcrumbCoreProps) {
  const currentPathname = pathname ?? windowInstance.location.pathname
  const resourceTypePlural = getResourceTypePluralFromUrl(currentPathname)

  const staticData = getStaticData({
    resourceTypePlural,
    project,
    environment,
    ownerName: profile?.url_slug,
    isProjectOwner:
      [
        'user-team-invitations',
        'billings',
      ].includes(resourceTypePlural!) || isProjectOwner,
    pathname: currentPathname,
  })

  const resourceTypeFromUrlMapped =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(SUBRESOURCE_MAPPER)(resourceTypePlural)
      ? SUBRESOURCE_MAPPER[resourceTypePlural]
      : resourceTypePlural
  const fallbackResourceName =
    isDefined(resourceTypeFromUrlMapped) &&
    isObjectKeyValidator(label)(resourceTypeFromUrlMapped)
      ? label[resourceTypeFromUrlMapped]
      : 'Resource'

  const currentBreadcrumb = BREADCRUMBS.find(({ regex: route }) =>
    currentPathname.match(route)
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
    currentPathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') ??
      'Operation'
  )
  const resourceOperation =
    pipeline?.operation_human_readable ?? resourceOperationFromUrl

  const generatedBreadcrumb = useMemo(
    () =>
      currentBreadcrumb?.generate({
        staticData,
        supportedOperations,
        projectToken,
        userToken,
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
          !!resource.is_archived,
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
  invitations: 'teams',
  members: 'teams',
} satisfies {
  [key in NonNullable<
    ReturnType<typeof getResourceTypePluralFromUrl>
  >]?: NonNullable<NonNullable<ReturnType<typeof getResourceTypePluralFromUrl>>>
}

function useBreadcrumb(useLegacyNavigation: boolean) {
  /** call old hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  useBreadcrumbGeneration()

  // TODO: after all routes are migrated, replace window.location.assign with useNavigate from Tanstack Router
  // const navigate = useNavigate({ from: '/profile/personal-access-tokens/$personalAccessTokenId/revoke' })
  const navigate = (url: string | URL) => window.location.assign(url)
  const {
    routes: { params: legacyParams },
  } = useRoutes()
  const tanstackRouterParams = useTanstackRouterParams({
    strict: false,
  }) as Params
  const params = useLegacyNavigation ? legacyParams : tanstackRouterParams

  const { data: project } = useProject(
    int(params?.projectId),
    breadcrumbFetchOptions
  )

  const { data: projectToken } = useProjectAPIToken(
    int(params?.projectId),
    params?.tokenId
  )

  const { data: userToken } = useUserToken(params?.personalAccessTokenId)

  const { data: environment } = useEnvironment(
    int(
      getEnvironmentIdFromParams({
        params,
      })
    ),
    breadcrumbFetchOptions
  )
  // Polling (refreshInterval) is enabled for useUserUrls to ensure the customer portal URL is kept up-to-date,
  // especially after a subscription or billing plan change. The backend may take a few seconds to generate or update
  // the portal link, so polling helps guarantee the UI receives the latest URL without the user having to refresh the page.
  const { data: userUrls } = useUserUrls({
    shouldFetch: USER_URLS_PATHS.map((expected) =>
      comparePaths(expected, location.pathname)
    ).some(Boolean),
    options: {
      refreshInterval: 5000,
    },
  })
  const { data: isProjectOwner } = useIsProjectOwner(int(params?.projectId))
  const { profile } = useProfile({
    revalidateOnFocus: false,
  })
  const { data: pipeline } = usePipeline(
    int(
      getPipelineIdFromParams({
        params,
      })
    ),
    breadcrumbFetchOptions
  )
  const { data: pipelineStep } = usePipelineStep({
    pipelineId: int(
      getPipelineIdFromParams({
        params,
      })
    ),
    stepId: int(
      getPipelineStepIdFromParams({
        params,
      })
    ),
    options: breadcrumbFetchOptions,
  })
  const { data: variable } = useVariable({
    variableId: int(
      getVariableIdFromParams({
        params,
      })
    ),
    options: breadcrumbFetchOptions,
  })
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const resourceTypePluralFromUrl =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(SUBRESOURCE_MAPPER)(resourceTypePlural)
      ? SUBRESOURCE_MAPPER[resourceTypePlural]
      : resourceTypePlural
  const resourceIdFromUrl = getResourceIdFromUrl(
    resourceTypePluralFromUrl,
    location.pathname
  )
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
    params,
    project,
    environment,
    profile,
    variable,
    member: teamMember,
    resource,
    pipeline,
    pipelineStep,
    projectToken,
    userToken,
    userUrls,
    isProjectOwner,
    navigate,
    supportedOperations,
    windowInstance: window,
  })
  return result
}

// TODO: Remove all the legacy code above related to the old breadcrumb system once the migration is complete.
// New hook for NextJS App Router
const useAppRouterBreadcrumbGeneration = () => {
  const params = useParams()
  const { location } = useLocation()
  const { profile } = useProfile({
    revalidateOnFocus: false,
  })
  const pathname = usePathname()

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
      return {
        ...params,
        resourceId: undefined,
        subResourceId: undefined,
      }
    }

    if (
      params?.subResourceType !== expectedResources?.subResourceType &&
      params?.subResourceType
    ) {
      return {
        ...params,
        subResourceId: undefined,
      }
    }

    return params || {}
  }

  let subResourceType: string | undefined = undefined

  if (typeof params?.resourceType === 'string') {
    subResourceType = params.resourceType
  }

  useActionBreadcrumb({
    ...(params || {}),
    pathname: pathname ?? undefined,
  })
  useDeploymentBreadcrumb({
    ...(params || {}),
    pathname: pathname ?? undefined,
  })
  useSubnetBreadcrumb(
    filterParams(params, {
      collection: 'environments',
      resourceTypes: [
        'networks',
        'pipelines',
        'subnets',
      ],
      subResourceType: subResourceType,
    }),
    profile,
    {
      ...location,
      pathname: pathname ?? location.pathname,
    }
  )

  return null
}

function getRouteStringParameter(
  name: string,
  parameters: Record<string, string | string[] | undefined> | null = null
): string | undefined {
  let result = undefined

  if (parameters && typeof parameters[name] === 'string') {
    result = parameters[name]
  }

  return result
}

function useAppRouterBreadcrumb() {
  /** call old hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  useAppRouterBreadcrumbGeneration()

  const navigate = useRouter().push as (url: string | URL) => void
  const params = useParams()
  const projectId = int(getRouteStringParameter('projectId', params))
  const tokenId = getRouteStringParameter('tokenId', params)
  const personalAccessTokenId = getRouteStringParameter(
    'personalAccessTokenId',
    params
  )

  const pathname = usePathname()

  const { data: project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: projectToken } = useProjectAPIToken(projectId, tokenId)
  const { data: userToken } = useUserToken(personalAccessTokenId)
  const { data: environment } = useEnvironment(
    int(
      getEnvironmentIdFromParams({
        params,
      })
    ),
    breadcrumbFetchOptions
  )
  // Polling (refreshInterval) is enabled for useUserUrls to ensure the customer portal URL is kept up-to-date,
  // especially after a subscription or billing plan change. The backend may take a few seconds to generate or update
  // the portal link, so polling helps guarantee the UI receives the latest URL without the user having to refresh the page.
  const { data: userUrls } = useUserUrls({
    shouldFetch: USER_URLS_PATHS.map((expected) =>
      comparePaths(expected, pathname ?? location.pathname)
    ).some(Boolean),
    options: {
      refreshInterval: 5000,
    },
  })
  const { data: isProjectOwner } = useIsProjectOwner()
  const { profile } = useProfile({
    revalidateOnFocus: false,
  })
  const { data: pipeline } = usePipeline(
    int(
      getPipelineIdFromParams({
        params,
      })
    ),
    breadcrumbFetchOptions
  )
  const { data: pipelineStep } = usePipelineStep({
    pipelineId: int(
      getPipelineIdFromParams({
        params,
      })
    ),
    stepId: int(
      getPipelineStepIdFromParams({
        params,
      })
    ),
    options: breadcrumbFetchOptions,
  })
  const { data: variable } = useVariable({
    variableId: int(
      getVariableIdFromParams({
        params,
      })
    ),
    options: breadcrumbFetchOptions,
  })
  const resourceTypePlural = getResourceTypePluralFromUrl(
    pathname ?? location.pathname
  )
  const resourceTypePluralFromUrl =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(SUBRESOURCE_MAPPER)(resourceTypePlural)
      ? SUBRESOURCE_MAPPER[resourceTypePlural]
      : resourceTypePlural
  const resourceIdFromUrl = getResourceIdFromUrl(
    resourceTypePluralFromUrl,
    pathname ?? location.pathname
  )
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
    int(getRouteStringParameter('teamId', params)),
    int(getRouteStringParameter('teamMemberId', params)),
    breadcrumbFetchOptions
  )

  /**
   * List with all supported resource type operations
   */
  const supportedOperations = (staticResourceTypeData?.supported_operations
    .map(({ operation }) => operation)
    .filter(isDefined) ?? []) as UseBreadcrumbCoreProps['supportedOperations']

  const result = useBreadcrumbCore({
    params,
    project,
    environment,
    profile,
    variable,
    member: teamMember,
    resource,
    pipeline,
    pipelineStep,
    projectToken,
    userToken,
    userUrls,
    isProjectOwner,
    navigate,
    supportedOperations,
    windowInstance: window,
    pathname: pathname ?? undefined,
  })
  return result
}

export { useAppRouterBreadcrumb, useBreadcrumb, useBreadcrumbCore }

import { useMemo, useState } from 'react'
import { useStaticResourceType } from '@hooks/static'
import {
  NavigateFn,
  useNavigate,
  useParams as useTanstackRouterParams,
} from '@tanstack/react-router'
import startCase from 'lodash/startCase'
import type { BreadCrumbOption } from '@devopness/ui-react'
import {
  environmentResourceTypePluralOptions,
  resourceTypeHumanReadable as label,
} from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { comparePaths } from 'src/helpers/comparePaths'
import {
  getResourceIdFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import { getColor } from 'src/helpers/theme'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import {
  breadcrumbFetchOptions,
  getEnvironmentIdFromParams,
  getPipelineIdFromParams,
  getPipelineStepIdFromParams,
  getStaticData,
  getVariableIdFromParams,
} from 'src/hooks/breadcrumb'
import { breadcrumb as actionBreadcrumbs } from 'src/hooks/breadcrumb/action'
import { breadcrumb as apiTokensBreadcrumbs } from 'src/hooks/breadcrumb/apiTokens'
import { breadcrumb as billingBreadcrumbs } from 'src/hooks/breadcrumb/billing'
import { breadcrumb as connectedAppsBreadcrumbs } from 'src/hooks/breadcrumb/connectedApps'
import { breadcrumb as credentialsBreadcrumbs } from 'src/hooks/breadcrumb/credentials'
import { breadcrumb as deploymentBreadcrumbs } from 'src/hooks/breadcrumb/deployment'
import { breadcrumb as environmentBreadcrumbs } from 'src/hooks/breadcrumb/environment'
import { breadcrumb as oauthAuthorizeBreadcrumbs } from 'src/hooks/breadcrumb/oauthAuthorize'
import { breadcrumb as organizationsBreadcrumbs } from 'src/hooks/breadcrumb/organizations'
import { breadcrumb as projectBreadcrumbs } from 'src/hooks/breadcrumb/projects'
import { breadcrumb as roleBreadcrumbs } from 'src/hooks/breadcrumb/roles'
import { breadcrumb as sourceProviderBreadcrumbs } from 'src/hooks/breadcrumb/sourceProvider'
import { breadcrumb as teamInvitationsBreadcrumbs } from 'src/hooks/breadcrumb/teamInvitation'
import { breadcrumb as teamBreadcrumbs } from 'src/hooks/breadcrumb/teams'
import { breadcrumb as urlSlugBreadcrumbs } from 'src/hooks/breadcrumb/urlSlug'
import { createBreadcrumbForResourceType } from 'src/hooks/breadcrumb/utils'
import { useEventListener } from 'src/hooks/useEventListener'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { resolveOrganizationUrlSlug } from 'src/hooks/useOrganizationContext/resolveOrganizationUrlSlug'
import type { UseResourceData } from 'src/hooks/useResource'
import { useResource } from 'src/hooks/useResource'
import { isApiUnavailable } from 'src/services/devopness/apiAvailability'
import { useAction } from 'src/services/hooks/action'
import { useEnvironment } from 'src/services/hooks/environment'
import { useNetwork } from 'src/services/hooks/network/network'
import { useOrganization } from 'src/services/hooks/organizations'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { useProfile } from 'src/services/hooks/profile'
import { useProject } from 'src/services/hooks/project'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import { useUserOAuthClient, useUserToken } from 'src/services/hooks/user'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { getResourceName } from 'src/utils/resourceType'
import type { TypeGuardReadonlyArray } from 'src/utils/typeGuards'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

const BREADCRUMBS = sourceProviderBreadcrumbs.concat(
  teamInvitationsBreadcrumbs,
  billingBreadcrumbs,
  projectBreadcrumbs,
  environmentBreadcrumbs,
  roleBreadcrumbs,
  credentialsBreadcrumbs,
  teamBreadcrumbs,
  oauthAuthorizeBreadcrumbs,
  organizationsBreadcrumbs,
  urlSlugBreadcrumbs,
  apiTokensBreadcrumbs,
  connectedAppsBreadcrumbs,
  actionBreadcrumbs,
  deploymentBreadcrumbs,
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
  organization: ReturnType<typeof useOrganization>['data']
  project: ReturnType<typeof useProject>['data']
  projectToken: ReturnType<typeof useProjectAPIToken>['data']
  userToken: ReturnType<typeof useUserToken>['data']
  connectedApp: ReturnType<typeof useUserOAuthClient>['data']
  clientId: Params['clientId']
  environment: ReturnType<typeof useEnvironment>['data']
  profile: ReturnType<typeof useProfile>['data']
  action: ReturnType<typeof useAction>['data']
  userUrls: ReturnType<typeof useUserUrls>['data']
  variable: ReturnType<typeof useVariable>['data']
  member: ReturnType<typeof useTeamMember>['data']
  network: ReturnType<typeof useNetwork>['data']
  subnet: ReturnType<typeof useSubnet>['data']
  pipeline: ReturnType<typeof usePipeline>['data'] | undefined
  pipelineStep: ReturnType<typeof usePipelineStep>['data']
  resource: UseResourceData | undefined
  isProjectOwner: boolean
  navigate: NavigateFn
  windowInstance: Window
  pathname?: string
}

/**
 * `useBreadcrumb` core functionalities, created for testing purposes
 */
function useBreadcrumbCore({
  params,
  organization,
  project,
  environment,
  profile,
  action,
  pipeline,
  pipelineStep,
  resource,
  variable,
  member,
  network,
  subnet,
  isProjectOwner,
  navigate,
  userUrls,
  supportedOperations,
  projectToken,
  userToken,
  connectedApp,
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
    organization,
    project,
    environment,
    ownerName: profile?.url_slug,
    isProjectOwner:
      ['user-team-invitations', 'billings'].includes(resourceTypePlural!) ||
      isProjectOwner,
    pathname: currentPathname,
    navigate,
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
        action,
        profileId: profile?.id,
        supportedOperations,
        projectToken,
        userToken,
        connectedApp,
        clientId: params?.clientId,
        project,
        navigate,
        userUrls,
        urlSlug: params?.urlSlug ?? '',
        projectId: params?.projectId ? String(params.projectId) : '',
        projectName: project?.name ?? label.project,
        resourceName: getResourceName(resource) ?? fallbackResourceName,
        resourceOperation,
        settingNames: {
          pipeline: pipeline?.name ?? label.pipeline,
          step: pipelineStep?.name ?? label.step,
          file: variable?.key ?? label.file,
          variable: variable?.key ?? label.variable,
          member: member?.name ?? label.member,
          network: network?.name ?? label.network,
          subnet: subnet?.name ?? label.subnet,
        },
        isEnvironmentArchived:
          isDefined(resource) &&
          'is_archived' in resource &&
          !!resource.is_archived,
        environmentId: getEnvironmentIdFromParams({ params })
          ? String(getEnvironmentIdFromParams({ params }))
          : '',
        environmentName: environment?.name ?? 'Environment',
        resourceId:
          isDefined(resource) && 'id' in resource ? String(resource.id) : '',
        pipelineId:
          isDefined(pipeline) && 'id' in pipeline ? String(pipeline.id) : '',
        pipelineStepId:
          isDefined(pipelineStep) && 'id' in pipelineStep
            ? String(pipelineStep.id)
            : '',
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
      action,
      environment,
      pipeline?.name,
      resource,
      variable?.key,
      params,
      project,
      profile?.id,
      userUrls,
      staticData,
    ]
  )

  return {
    data: generatedBreadcrumb,
    isLoading: !isDefined(generatedBreadcrumb),
  }
}

const USER_URLS_PATHS = [
  '/profile/billing',
] as unknown as TypeGuardReadonlyArray<'/profile/billing'>

const SUBRESOURCE_MAPPER = {
  invitations: 'teams',
  members: 'teams',
  deployments: 'applications',
} satisfies {
  [
    key in
      | NonNullable<ReturnType<typeof getResourceTypePluralFromUrl>>
      | 'deployments'
  ]?: NonNullable<NonNullable<ReturnType<typeof getResourceTypePluralFromUrl>>>
}

/**
 * Overlay chrome for any API outage kind. Do not wait for breadcrumb
 * generators to finish: on a cold load with the API down, those fetches
 * never resolve and `result.data` stays undefined.
 */
function applyServiceUnavailableBreadcrumb(
  result: ReturnType<typeof useBreadcrumbCore>
): ReturnType<typeof useBreadcrumbCore> {
  const serviceBreadcrumb: BreadCrumbOption = {
    label: 'Service unavailable',
    list: [],
    badge: {
      icon: true,
      name: 'cloudWarning',
      backgroundColor: getColor('red.500'),
    },
    onClick: () => {},
  }
  const base = result.data ?? {
    regex: '',
    meta: {
      breadcrumbs: [],
      subcrumbs: [],
      breadcrumbsStyle: {
        borderColor: getColor('red.500'),
        backgroundColor: getColor('white'),
      },
    },
  }

  return {
    ...result,
    isLoading: false,
    data: {
      ...base,
      meta: {
        ...base.meta,
        breadcrumbsStyle: {
          ...base.meta.breadcrumbsStyle,
          backgroundColor: getColor('red.50'),
        },
        breadcrumbs: [serviceBreadcrumb],
      },
    },
  }
}

function useBreadcrumb() {
  const navigate = useNavigate()
  const params = useTanstackRouterParams({
    strict: false,
  }) as Params

  /**
   * Seed from the process-wide flag so a remount (route change or Strict Mode)
   * still shows the crumb after SWR has paused and no new error event fires.
   */
  const [is503BannerVisible, setIs503BannerVisible] = useState(isApiUnavailable)
  useEventListener('@devopness-503-API-Error', () => {
    /**
     * Do not clear this on pathname change. The overlay is a platform outage,
     * not a missing resource, so breadcrumbs must stay on "Service unavailable"
     * while the user clicks between private routes.
     */
    setIs503BannerVisible(true)
  })

  const { data: action } = useAction(
    int(params?.actionId),
    breadcrumbFetchOptions
  )

  const projectId = int(params?.projectId) ?? int(action?.project?.id)

  const { data: project } = useProject(projectId, breadcrumbFetchOptions)

  const organizationUrlSlug = resolveOrganizationUrlSlug({
    urlSlugFromRoute: params?.urlSlug,
    projectOrganizationUrlSlug: project?.organization?.url_slug,
  })

  const { data: organization } = useOrganization({
    organizationId: organizationUrlSlug,
    options: breadcrumbFetchOptions,
  })

  const { data: projectToken } = useProjectAPIToken(
    int(params?.projectId),
    params?.tokenId
  )

  const { data: userToken } = useUserToken(params?.personalAccessTokenId)

  const { data: connectedApp } = useUserOAuthClient(params?.clientId)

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

  // Extract parent resource IDs from URL for breadcrumb name resolution
  const networkIdFromUrl = location.pathname.match(/\/networks\/(\d+)/)?.[1]
  const subnetIdFromUrl = location.pathname.match(/\/subnets\/(\d+)/)?.[1]

  const { data: network } = useNetwork(
    int(networkIdFromUrl),
    breadcrumbFetchOptions
  )
  const { data: subnet } = useSubnet(
    int(subnetIdFromUrl),
    breadcrumbFetchOptions
  )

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
    resourceId:
      resourceTypePlural === 'organizations'
        ? resourceIdFromUrl
        : int(resourceIdFromUrl),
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
    organization,
    project,
    environment,
    profile,
    action,
    variable,
    member: teamMember,
    network,
    subnet,
    resource,
    pipeline,
    pipelineStep,
    projectToken,
    userToken,
    connectedApp,
    clientId: params?.clientId,
    userUrls,
    isProjectOwner,
    navigate,
    supportedOperations,
    windowInstance: window,
  })

  if (is503BannerVisible) {
    return applyServiceUnavailableBreadcrumb(result)
  }

  return result
}

export { applyServiceUnavailableBreadcrumb, useBreadcrumb, useBreadcrumbCore }

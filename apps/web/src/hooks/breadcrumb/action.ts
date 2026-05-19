import { SdkModels } from '@devopness/sdk-js'
import type { BreadCrumbOption } from 'src/components/BreadCrumbs'
import type { NavigateOptionProps } from 'src/components/SubMenu/Navigate'
import { getMiniCardBackground } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

import type { BreadcrumbGenerator } from '.'
import {
  getCrumbConfigurationOption,
  getProfileBreadcrumb,
  navigationModuleOptions,
} from '.'

const getActionContext = (
  openedAction: SdkModels.Action | undefined
): 'organization' | 'project' | 'environment' => {
  if (!isDefined(openedAction)) return 'organization'

  // TODO: Remove this temporary compatibility workaround for legacy credentials.
  //
  // Credentials created before the "Credential at Organization Level" project
  // still include `project` and `environment` fields in the API response.
  // So the context check logic below does not work properly, and returns as
  // "environment-scoped" instead of "organization-scoped".
  //
  // Remove this special handling once the API no longer returns those fields for
  // migrated credentials.
  if (openedAction.resource.type === 'credential') {
    return 'organization'
  }

  return !isDefined(openedAction.project) &&
    !isDefined(openedAction.environment)
    ? 'organization'
    : isDefined(openedAction.project) && !isDefined(openedAction.environment)
      ? 'project'
      : 'environment'
}

const handleGetActionLabel = (action: SdkModels.Action | undefined) => {
  const actionResource = action?.resource

  if (actionResource?.data) {
    return actionResource.data.name
  }

  return actionResource?.type_human_readable
}

/**
 * Generates scope-aware breadcrumbs for action pages
 * Returns breadcrumb chain based on action scope (org/project/environment level)
 */
function generateActionBreadcrumbs(
  openedAction: SdkModels.Action | undefined,
  profileId: number | undefined,
  navigate: ReturnType<typeof import('@tanstack/react-router').useNavigate>
): BreadCrumbOption[] {
  if (!isDefined(openedAction)) return []

  const context = getActionContext(openedAction)

  const organizationBreadcrumb = getProfileBreadcrumb({
    navigate,
    ownerName: openedAction.organization?.name,
    ownerSlug: openedAction.organization?.url_slug,
    isProjectOwner: openedAction.organization?.owner?.id === profileId,
  })

  const projectBreadcrumb = {
    badge: {
      backgroundColor: getMiniCardBackground(openedAction.project?.id ?? 0),
    },
    label: openedAction.project?.name ?? 'Project',
    onClick: () =>
      navigate({
        to: '/projects/$projectId',
        params: { projectId: openedAction.project!.id },
      }),
    list: [],
  }

  const environmentBreadcrumb = {
    badge: {
      backgroundColor: getMiniCardBackground(openedAction.environment?.id ?? 0),
    },
    label: openedAction.environment?.name ?? 'Environment',
    onClick: () =>
      navigate({
        to: '/projects/$projectId/environments/$environmentId',
        params: {
          projectId: openedAction.project!.id,
          environmentId: openedAction.environment!.id,
        },
      }),
    list: [],
  }

  const navigateCrumbSettings = getCrumbConfigurationOption(
    `${openedAction.resource.type}s` as const,
    openedAction.resource
  )

  const resourceBreadcrumb = {
    label: navigateCrumbSettings.label,
    badge: navigateCrumbSettings.badge,
    list:
      context == 'organization'
        ? []
        : navigationModuleOptions(
            String(openedAction.project?.id),
            String(openedAction.environment?.id),
            navigate
          ),
    onClick: () =>
      navigate({
        to:
          context == 'organization'
            ? (`/@${openedAction.organization!.url_slug}/${navigateCrumbSettings.navigationPath}` as any)
            : (`/projects/${openedAction.project!.id}/environments/${openedAction.environment!.id}/${navigateCrumbSettings.navigationPath}/` as any),
      }),
  }

  // Organization-level actions (explicit context override or no project/environment)
  if (context === 'organization') {
    return [
      organizationBreadcrumb,
      resourceBreadcrumb,
    ]
  }

  // Project-level actions
  if (context === 'project') {
    return [
      organizationBreadcrumb,
      projectBreadcrumb,
      resourceBreadcrumb,
    ]
  }

  // Environment-level actions (full hierarchy)
  if (context === 'environment') {
    return [
      organizationBreadcrumb,
      projectBreadcrumb,
      environmentBreadcrumb,
      resourceBreadcrumb,
    ]
  }

  return []
}

/**
 * Generates subcrumbs for action pages (resource name and action ID)
 */
function generateActionSubcrumbs(
  openedAction: SdkModels.Action | undefined,
  navigate: ReturnType<typeof import('@tanstack/react-router').useNavigate>,
  includeRetrySubcrumb = false
): NavigateOptionProps[] {
  if (!isDefined(openedAction)) {
    return [
      { label: 'Action', list: [] },
    ]
  }

  const context = getActionContext(openedAction)

  const actionTypeRemove = openedAction.type === SdkModels.ActionType.Delete

  const navigateBasePath =
    context === 'organization'
      ? `/@${openedAction.organization!.url_slug}`
      : context === 'project'
        ? `/projects/${openedAction.project!.id}`
        : context === 'environment'
          ? `/projects/${openedAction.project!.id}/environments/${openedAction.environment!.id}`
          : undefined

  const resourceTypeHumanReadable =
    openedAction.resource.type_human_readable ?? 'Resource'
  const resourceTypeHumanReadablePlural = `${resourceTypeHumanReadable}s`

  const navigateCrumbSettings = getCrumbConfigurationOption(
    `${openedAction.resource.type}s` as const,
    openedAction.resource
  )

  // Dropdown options only for environment-level actions
  const handleGetDropdownOptions = () =>
    isDefined(navigateBasePath)
      ? [
          {
            label: `All ${resourceTypeHumanReadablePlural}`,
            onClick: () =>
              navigate({
                to: `${navigateBasePath}/${navigateCrumbSettings.navigationPath}/` as any,
              }),
          },
          {
            label: `Add ${resourceTypeHumanReadable}`,
            onClick: () =>
              navigate({
                to: `${navigateBasePath}/${navigateCrumbSettings.navigationPath}/add` as any,
              }),
          },
        ]
      : []

  const subcrumbs: NavigateOptionProps[] = [
    {
      label: handleGetActionLabel(openedAction) ?? '',
      list: handleGetDropdownOptions(),
      link:
        actionTypeRemove || !isDefined(navigateBasePath)
          ? undefined
          : {
              url: joinPaths([
                navigateBasePath as any,
                navigateCrumbSettings.navigationPath,
                String(openedAction.resource.id) as ':resourceId',
              ]),
            },
    },
    {
      label: `#${openedAction.id}`,
      list: [],
      ...(includeRetrySubcrumb
        ? { link: { url: `/actions/${openedAction.id}` } }
        : {}),
    },
  ]

  if (includeRetrySubcrumb) {
    subcrumbs.push({
      label: 'Retry',
      list: [],
    })
  }

  return subcrumbs
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/actions/[0-9]+[/]?$',
    generate: ({ action: openedAction, profileId, navigate }) => {
      const navigateCrumbSettings = getCrumbConfigurationOption(
        isDefined(openedAction)
          ? (`${openedAction.resource.type}s` as const)
          : undefined,
        openedAction?.resource
      )

      return {
        meta: {
          breadcrumbs: generateActionBreadcrumbs(
            openedAction,
            profileId,
            navigate
          ),
          subcrumbs: generateActionSubcrumbs(openedAction, navigate, false),
          breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
        },
      }
    },
  },
  {
    regex: '/actions/[0-9]+/retry[/]?$',
    generate: ({ action: openedAction, profileId, navigate }) => {
      const navigateCrumbSettings = getCrumbConfigurationOption(
        isDefined(openedAction)
          ? (`${openedAction.resource.type}s` as const)
          : undefined,
        openedAction?.resource
      )

      return {
        meta: {
          breadcrumbs: generateActionBreadcrumbs(
            openedAction,
            profileId,
            navigate
          ),
          subcrumbs: generateActionSubcrumbs(openedAction, navigate, true),
          breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
        },
      }
    },
  },
] as const

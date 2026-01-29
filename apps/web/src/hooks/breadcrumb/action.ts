import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import type { RouteParams as Params } from 'src/constants/routes'
import { useBreadcrumb } from 'src/context/breadcrumb.context'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { usePrevious } from 'src/hooks/usePrevious'
import { useAction } from 'src/services/hooks/action'
import useProfile from 'src/services/hooks/profile'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'
import type { Route } from './'
import {
  breadcrumbFetchOptions,
  getCrumbConfigurationOption,
  getProfileBreadcrumb,
  navigateTo,
  navigationModuleOptions,
} from './'

const handleGetActionLabel = (action: SdkModels.Action | undefined) => {
  const actionResource = action?.resource

  if (actionResource?.data) {
    return actionResource.data.name
  }

  return actionResource?.type_human_readable
}

const getActionBreadcrumb = (
  openedAction: SdkModels.Action | undefined,
  profileId: number | undefined
) => {
  const navigateBasePathEnvironment =
    isDefined(openedAction?.project) && isDefined(openedAction.environment)
      ? (`/projects/${openedAction.project.id}/environments/${openedAction.environment.id}` as '/projects/:projectId/environments/:environmentId')
      : undefined

  const actionTypeRemove = openedAction?.type === SdkModels.ActionType.Delete

  const resourceTypeHumanReadable =
    openedAction?.resource.type_human_readable ?? 'Resource'
  // Add 's' to resource type to make it plural
  // TODO: set values dynamically using `resource_type_human_readable_plural`
  // returned by API endpoint `GET /static/resource-types`
  // See: https://devopness.atlassian.net/browse/DVN-10088
  const resourceTypeHumanReadablePlural = `${resourceTypeHumanReadable}s`
  const resourceType = (
    [
      'deployment',
    ] as unknown as TypeGuardReadonlyArray<'deployment'>
  ).includes(openedAction?.resource.type)
    ? 'application'
    : openedAction?.resource.type
  const resourceTypePlural = isDefined(resourceType)
    ? (`${resourceType}s` as const)
    : undefined

  const handleGetDropdownOptions = () => [
    {
      label: `All ${resourceTypeHumanReadablePlural}`,
      onClick:
        isDefined(navigateBasePathEnvironment) && isDefined(resourceTypePlural)
          ? navigateTo(
              joinPaths([
                navigateBasePathEnvironment,
                resourceTypePlural,
              ])
            )
          : undefined,
    },
    {
      label: `Add ${resourceTypeHumanReadable}`,
      onClick:
        isDefined(navigateBasePathEnvironment) && isDefined(resourceTypePlural)
          ? navigateTo(
              joinPaths([
                navigateBasePathEnvironment,
                resourceTypePlural,
                'add',
              ])
            )
          : undefined,
    },
  ]

  const navigateCrumbSettings = getCrumbConfigurationOption(
    isDefined(openedAction)
      ? (`${openedAction.resource.type}s` as const)
      : undefined,
    openedAction?.resource
  )

  const handleBreadCrumbNavigateTo = () =>
    navigateTo(
      `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
    )

  const isProjectOwner = openedAction?.project?.created_by_user.id === profileId

  const profileBreadcrumb = getProfileBreadcrumb({
    ownerName: openedAction?.project?.created_by_user.name ?? 'Project Owner',
    isProjectOwner,
  })

  return {
    regex: '/actions/[0-9]+[/]?$',
    meta: {
      breadcrumbs:
        isDefined(openedAction) &&
        isDefined(openedAction.project) &&
        isDefined(openedAction.environment)
          ? [
              profileBreadcrumb,
              {
                badge: {
                  backgroundColor: getMiniCardBackground(
                    openedAction.project.id
                  ),
                },
                label: `${openedAction.project.name}`,
                list: [],
                onClick: isProjectOwner
                  ? navigateTo(`/projects/${openedAction.project.id}/`)
                  : navigateTo(
                      `/projects/${openedAction.project.id}/environments/`
                    ),
              },
              {
                label: `${openedAction.environment.name}`,
                list: [],
                badge: {
                  icon: true,
                  name: 'cubes',
                  backgroundColor: getColor('orange.600'),
                },
                onClick: navigateTo(
                  `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}/`
                ),
              },
              {
                label: navigateCrumbSettings.label,
                list: navigationModuleOptions(
                  String(openedAction.project.id),
                  String(openedAction.environment.id)
                ),
                onClick: handleBreadCrumbNavigateTo(),
                badge: navigateCrumbSettings.badge,
              },
            ]
          : [],
      subcrumbs: isDefined(openedAction)
        ? [
            {
              label: handleGetActionLabel(openedAction) ?? '',
              list: handleGetDropdownOptions(),
              link:
                actionTypeRemove ||
                !isDefined(navigateBasePathEnvironment) ||
                !isDefined(openedAction)
                  ? undefined
                  : {
                      url: joinPaths([
                        navigateBasePathEnvironment,
                        navigateCrumbSettings.navigationPath,
                        String(openedAction.resource.id) as ':resourceId',
                      ]),
                    },
            },
            {
              label: `#${openedAction?.id}`,
              list: [],
            },
          ]
        : [
            {
              label: 'Action',
              list: [],
            },
          ],
      breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
    },
  } as const satisfies Route
}

const useActionBreadcrumb = ({
  actionId,
  pathname,
}: Params & { pathname?: string }) => {
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { openedAction: action } = useAction(
    int(actionId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()
  const previousActionStatus = usePrevious(action?.status)
  const isVirtualHostDeploy =
    isDefined(action) &&
    action.resource.type === 'virtual-host' &&
    action.type === 'deploy'

  const hasStatusChangedToCompleted =
    isDefined(action) &&
    isDefined(previousActionStatus) &&
    previousActionStatus !== 'completed' &&
    action.status === 'completed'

  const hasApplication =
    isDefined(action?.resource.data) &&
    'application' in action.resource.data &&
    isDefined(action.resource.data.application)

  /**
   * On virtual-host:deploy status change to 'completed'
   * the user will be navigated to the virtual host domain
   */
  if (
    isVirtualHostDeploy &&
    hasStatusChangedToCompleted &&
    !hasApplication &&
    isDefined(action.resource.data)
  ) {
    window.location.assign(`http://${action.resource.data.name}`)
  }
  useEffect(() => {
    const actionBreadcrumb = getActionBreadcrumb(action, profile?.id)
    const currentPathname = pathname ?? location.pathname

    if (
      !isDefined(actionBreadcrumb?.regex) ||
      !currentPathname.match(actionBreadcrumb.regex)
    )
      return

    setBreadcrumb({
      ...actionBreadcrumb,
      path: currentPathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    action,
    actionId,
    profile?.id,
    pathname,
  ])

  return null
}

export { getActionBreadcrumb, useActionBreadcrumb }

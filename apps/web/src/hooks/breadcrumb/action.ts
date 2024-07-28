import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import type { Route } from './'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { usePrevious } from 'src/hooks/usePrevious'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useAction from 'src/services/hooks/action'
import useProfile from 'src/services/hooks/profile'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'

const handleGetActionLabel = (action: SdkModels.Action) => {
  const actionResource = action.resource

  if (actionResource.data) {
    return actionResource.data.name
  }

  return actionResource.type_human_readable
}

const getActionBreadcrumb = (
  openedAction: SdkModels.Action | undefined,
  profileId: number | undefined
) => {
  if (
    !isDefined(openedAction) ||
    !isDefined(openedAction.project) ||
    !isDefined(openedAction.environment)
  )
    return undefined

  const navigateBasePathEnvironment =
    `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}` as '/projects/:projectId/environments/:environmentId'

  const actionTypeRemove = openedAction.type === SdkModels.ActionType.Remove

  const resourceTypeHumanReadable = openedAction.resource.type_human_readable
  // Add 's' to resource type to make it plural
  // TODO: set values dynamically using `resource_type_human_readable_plural`
  // returned by API endpoint `GET /static/resource-types`
  // See: https://devopness.atlassian.net/browse/DVN-10088
  const resourceTypeHumanReadablePlural = `${resourceTypeHumanReadable}s`
  const resourceType = (
    [
      'deployment',
    ] as unknown as TypeGuardReadonlyArray<'deployment'>
  ).includes(openedAction.resource.type)
    ? 'application'
    : openedAction.resource.type
  const resourceTypePlural = `${resourceType}s` as const

  const handleGetDropdownOptions = () => [
    {
      label: `All ${resourceTypeHumanReadablePlural}`,
      onClick: navigateTo(
        joinPaths([
          navigateBasePathEnvironment,
          resourceTypePlural,
        ])
      ),
    },
    {
      label: `Add ${resourceTypeHumanReadable}`,
      onClick: navigateTo(
        joinPaths([
          navigateBasePathEnvironment,
          resourceTypePlural,
          'add',
        ])
      ),
    },
  ]

  const navigateCrumbSettings = getCrumbConfigurationOption(
    `${openedAction.resource.type}s` as const,
    openedAction.resource
  )

  const handleBreadCrumbNavigateTo = () =>
    navigateTo(
      `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
    )

  const isProjectOwner = openedAction.project.created_by_user.id === profileId

  const profileBreadcrumb = getProfileBreadcrumb({
    ownerName: openedAction.project.created_by_user.name,
    isProjectOwner,
  })

  return {
    regex: '/actions/[0-9]+[/]?$',
    meta: {
      breadcrumbs: [
        profileBreadcrumb || [],
        {
          badge: {
            bgColor: getMiniCardBackground(openedAction.project.id),
          },
          label: `${openedAction.project.name}`,
          list: [],
          onClick: isProjectOwner
            ? navigateTo(`/projects/${openedAction.project.id}/`)
            : navigateTo(`/projects/${openedAction.project.id}/environments/`),
        },
        {
          label: `${openedAction.environment.name}`,
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('tailwind.orange.600'),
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
          icon: navigateCrumbSettings.icon,
        },
      ],
      subcrumbs: [
        {
          label: handleGetActionLabel(openedAction),
          list: handleGetDropdownOptions(),
          link: actionTypeRemove
            ? undefined
            : {
                url: joinPaths([
                  navigateBasePathEnvironment,
                  navigateCrumbSettings.navigationPath,
                  String(openedAction.resource.id) as ':resourceId',
                ]),
              },
        },
        { label: `#${openedAction.id}`, list: [] },
      ],
      breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
    },
  } as const satisfies Route
}

const useActionBreadcrumb = ({ actionId }: Params) => {
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { openedAction: action } = useAction(actionId, breadcrumbFetchOptions)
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

    if (
      !isDefined(actionBreadcrumb?.regex) ||
      !location.pathname.match(actionBreadcrumb.regex)
    )
      return

    setBreadcrumb({ ...actionBreadcrumb, path: location.pathname })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    action,
    actionId,
    profile?.id,
  ])

  return null
}

export { getActionBreadcrumb, useActionBreadcrumb }

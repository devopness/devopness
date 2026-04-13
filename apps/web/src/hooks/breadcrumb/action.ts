import { SdkModels } from '@devopness/sdk-js'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import type { BreadcrumbGenerator } from '.'
import {
  getCrumbConfigurationOption,
  getProfileBreadcrumb,
  navigationModuleOptions,
} from '.'

const handleGetActionLabel = (action: SdkModels.Action | undefined) => {
  const actionResource = action?.resource

  if (actionResource?.data) {
    return actionResource.data.name
  }

  return actionResource?.type_human_readable
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/actions/[0-9]+[/]?$',
    generate: ({ action: openedAction, profileId, navigate }) => {
      const navigateBasePathEnvironment =
        isDefined(openedAction?.project) && isDefined(openedAction.environment)
          ? (`/projects/${openedAction.project.id}/environments/${openedAction.environment.id}` as `/projects/${number}/environments/${number}`)
          : undefined

      const actionTypeRemove =
        openedAction?.type === SdkModels.ActionType.Delete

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
            isDefined(navigateBasePathEnvironment) &&
            isDefined(resourceTypePlural)
              ? () =>
                  navigate({
                    to: joinPaths([
                      navigateBasePathEnvironment,
                      resourceTypePlural,
                    ]) as any,
                  })
              : undefined,
        },
        {
          label: `Add ${resourceTypeHumanReadable}`,
          onClick:
            isDefined(navigateBasePathEnvironment) &&
            isDefined(resourceTypePlural)
              ? () =>
                  navigate({
                    to: joinPaths([
                      navigateBasePathEnvironment,
                      resourceTypePlural,
                      'add',
                    ]) as any,
                  })
              : undefined,
        },
      ]

      const navigateCrumbSettings = getCrumbConfigurationOption(
        isDefined(openedAction)
          ? (`${openedAction.resource.type}s` as const)
          : undefined,
        openedAction?.resource
      )

      const handleBreadCrumbNavigateTo = () => () =>
        navigate({
          to: `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/` as any,
        })

      const isProjectOwner =
        openedAction?.project?.organization?.owner?.id === profileId

      const profileBreadcrumb = getProfileBreadcrumb({
        isProjectOwner,
        ownerName: openedAction?.project?.organization?.name,
        ownerSlug: openedAction?.project?.organization?.url_slug,
        navigate,
      })

      return {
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
                        openedAction.project!.id
                      ),
                    },
                    label: `${openedAction.project!.name}`,
                    list: [],
                    onClick: isProjectOwner
                      ? () =>
                          navigate({
                            to: `/projects/${openedAction.project!.id}/` as any,
                          })
                      : () =>
                          navigate({
                            to: `/projects/${openedAction.project!.id}/environments/` as any,
                          }),
                  },
                  {
                    label: `${openedAction.environment!.name}`,
                    list: [],
                    badge: {
                      icon: true,
                      name: 'cubes',
                      backgroundColor: getColor('orange.600'),
                    },
                    onClick: () =>
                      navigate({
                        to: `/projects/${openedAction.project!.id}/environments/${openedAction.environment!.id}/` as any,
                      }),
                  },
                  {
                    label: navigateCrumbSettings.label,
                    list: navigationModuleOptions(
                      String(openedAction.project!.id),
                      String(openedAction.environment!.id),
                      navigate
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
      }
    },
  },
  {
    regex: '/actions/[0-9]+/retry[/]?$',
    generate: ({ action: openedAction, profileId, navigate }) => {
      const navigateBasePathEnvironment =
        isDefined(openedAction?.project) && isDefined(openedAction.environment)
          ? (`/projects/${openedAction.project.id}/environments/${openedAction.environment.id}` as `/projects/${number}/environments/${number}`)
          : undefined

      const actionTypeRemove =
        openedAction?.type === SdkModels.ActionType.Delete

      const resourceTypeHumanReadable =
        openedAction?.resource.type_human_readable ?? 'Resource'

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

      const navigateCrumbSettings = getCrumbConfigurationOption(
        isDefined(openedAction)
          ? (`${openedAction.resource.type}s` as const)
          : undefined,
        openedAction?.resource
      )

      const isProjectOwner =
        openedAction?.project?.organization?.owner?.id === profileId

      const profileBreadcrumb = getProfileBreadcrumb({
        isProjectOwner,
        ownerName: openedAction?.project?.organization?.name,
        ownerSlug: openedAction?.project?.organization?.url_slug,
        navigate,
      })

      return {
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
                        openedAction.project!.id
                      ),
                    },
                    label: `${openedAction.project!.name}`,
                    list: [],
                    onClick: isProjectOwner
                      ? () =>
                          navigate({
                            to: `/projects/${openedAction.project!.id}/` as any,
                          })
                      : () =>
                          navigate({
                            to: `/projects/${openedAction.project!.id}/environments/` as any,
                          }),
                  },
                  {
                    label: `${openedAction.environment!.name}`,
                    list: [],
                    badge: {
                      icon: true,
                      name: 'cubes',
                      backgroundColor: getColor('orange.600'),
                    },
                    onClick: () =>
                      navigate({
                        to: `/projects/${openedAction.project!.id}/environments/${openedAction.environment!.id}/` as any,
                      }),
                  },
                  {
                    label: navigateCrumbSettings.label,
                    list: navigationModuleOptions(
                      String(openedAction.project!.id),
                      String(openedAction.environment!.id),
                      navigate
                    ),
                    onClick: () =>
                      navigate({
                        to: `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/` as any,
                      }),
                    badge: navigateCrumbSettings.badge,
                  },
                ]
              : [],
          subcrumbs: isDefined(openedAction)
            ? [
                {
                  label: handleGetActionLabel(openedAction) ?? '',
                  list: [],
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
                  link: {
                    url: `/actions/${openedAction.id}`,
                  },
                },
                {
                  label: 'Retry',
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
      }
    },
  },
] as const

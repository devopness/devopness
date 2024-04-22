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
import type { ResourceType } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useAction from 'src/services/hooks/action'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { joinPaths } from 'src/utils/joinPaths'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'

const handleGetActionLabel = (action: SdkModels.Action) => {
  const { InProgress, Pending } = SdkModels.ActionStatus
  const { Deployment, SslCertificate } = SdkModels.ResourceType

  const actionResource = action.resource

  if (action.type === SdkModels.ActionType.Remove) {
    if (
      [
        InProgress,
        Pending,
      ].includes(action.status)
    ) {
      return 'Removing action'
    } else if (actionResource.type_human_readable) {
      return `${actionResource.type_human_readable} removed`
    }
  } else if (actionResource.data) {
    return actionResource.data.name
  } else if (actionResource.data === null && actionResource.type) {
    if (
      [
        Deployment,
        SslCertificate,
      ].includes(actionResource.type)
    ) {
      return 'Application removed'
    }

    return `${actionResource.type_human_readable} removed`
  }
  return 'Undefined'
}
// eslint-disable-next-line import/group-exports
export const getActionBreadcrumb = (
  openedAction: SdkModels.Action,
  profileId: number | undefined,
  project: SdkModels.Project
): Route[] => {
  const isProjectOwner = project?.created_by_user?.id === profileId

  if (openedAction !== null) {
    const action = openedAction

    if (action && openedAction.project) {
      const navigateCrumbSettings = getCrumbConfigurationOption(
        // TODO: remove this after virtual host support has been added
        // @see {@link https://devopness.atlassian.net/browse/DVN-14160 | DVN-14160}
        openedAction.resource.type as ResourceType,
        openedAction.resource
      )

      if (openedAction.environment) {
        const navigateBasePathEnvironment =
          `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}` as '/projects/:projectId/environments/:environmentId'

        const actionTypeRemove =
          openedAction.type === SdkModels.ActionType.Remove

        // TODO: remove this comparison after project Web Domains
        //
        // Web Domains will "upgrade" ssl-certificate to a direct
        // child of an environment, meaning that Details, Summary
        // and Add routes should follow the same pattern as others
        // resource types
        //
        // This implies that the this code needs to be reviewed after
        // those changes, to update redirect to applications to the
        // use cases mentioned above.
        //
        // @see {@link https://devopness.atlassian.net/browse/DVN-13799 | DVN-13799}
        const resourceTypeHumanReadable =
          openedAction.resource.type === 'ssl-certificate'
            ? 'Application'
            : openedAction.resource.type_human_readable
        // Add 's' to resource type to make it plural
        // TODO: set values dynamically using `resource_type_human_readable_plural`
        // returned by API endpoint `GET /static/resource-types`
        // See: https://devopness.atlassian.net/browse/DVN-10088
        const resourceTypeHumanReadablePlural = `${resourceTypeHumanReadable}s`
        const resourceType = (
          [
            'ssl-certificate',
            'deployment',
          ] as unknown as TypeGuardReadonlyArray<'ssl-certificate' | 'deployment'>
        ).includes(
          openedAction.resource.type
        )
          ? 'application'
          : (openedAction.resource.type as Exclude<
              ResourceType,
              'ssl-certificate'
            >)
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

        const handleBreadCrumbNavigateTo = () =>
          navigateTo(
            `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
          )

        const handleSubcrumbNavigateTo = () => {
          if (!actionTypeRemove && openedAction.resource.data !== null) {
            const { Deployment, SslCertificate } = SdkModels.ResourceType

            const belongApplicationModule = [
              Deployment,
              SslCertificate,
            ].includes(openedAction.resource.type)

            // TO DO: we currently workaround issues on SDK, that does not expose `<resource>_id` attributes on the `SdkModels.*Relation` types by
            // converting the resource.data to a type that exposes `application_id`. In the current code we're converting to `CronJobCreate` type
            // This is obviously a hack and should be refactored
            const resourceTypesApplication = [
              SdkModels.ResourceType.Deployment,
              SdkModels.ResourceType.SslCertificate,
            ].includes(openedAction.resource.type)
            const resource = openedAction.resource
              .data as unknown as SdkModels.CronJobEnvironmentCreate
            const applicationId = resourceTypesApplication
              ? resource.application_id
              : null

            if (belongApplicationModule && applicationId) {
              const routePath = `${navigateCrumbSettings.navigationPath}/${applicationId}`
              return `${navigateBasePathEnvironment}/${routePath}/`
            } else {
              const routePath = `${navigateCrumbSettings.navigationPath}/${openedAction.resource.id}`
              return `${navigateBasePathEnvironment}/${routePath}`
            }
          }
        }
        const profileBreadcrumb = getProfileBreadcrumb({
          project,
          isProjectOwner,
        })

        return [
          {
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
                    : navigateTo(
                        `/projects/${openedAction.project.id}/environments/`
                      ),
                },
                {
                  label: `${openedAction.environment.name}`,
                  list: [],
                  link: {
                    url: `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}/`,
                  },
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
                  label: handleGetActionLabel(action),
                  list: handleGetDropdownOptions(),
                  link: actionTypeRemove
                    ? undefined
                    : { url: handleSubcrumbNavigateTo() },
                },
                { label: `#${openedAction.id}`, list: [] },
              ],
              submenuButtons: [],
              breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
            },
          },
        ] as Route[]
      }
    }
  }
  return []
}

export const useActionBreadcrumb = ({ actionId }: Params) => {
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { openedAction } = useAction(actionId, {
    ...breadcrumbFetchOptions,
  })
  const { data: project } = useProject(
    openedAction?.project?.id,
    breadcrumbFetchOptions
  )

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (openedAction && project) {
      const routeOptions = getActionBreadcrumb(
        openedAction,
        profile?.id,
        project
      )

      const currentOptions = routeOptions.find(
        ({ regex }) => regex && location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [
    openedAction,
    actionId,
    project,
    profile?.id,
  ])
  return null
}

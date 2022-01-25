import { useEffect } from 'react'
import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import { Action } from '@devopness/sdk-js/dist/api/generated/models'

import useProfile from 'src/services/hooks/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useProjects from 'src/services/hooks/projects'
import { DropdownOption } from 'src/components/Dropdown'
import { Params } from 'src/redux/routes/reducer'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { breadcrumbFetchOptions, Route, getProfileBreadcrumb, navigateTo, getCrumbConfigurationOption } from './'
import useAction from 'src/services/hooks/action'

const navigationModuleOptions = (
  projectId: number,
  environmentId?: number
): DropdownOption[] => {
  const getDropdownModuleOption = (resourceType: SdkModels.ResourceType) => {
    const { label, icon, badge } = getCrumbConfigurationOption(resourceType)
    return { label, icon, badge }
  }
  let moduleOptions: DropdownOption[] = []

  if (environmentId) {
    const navigateBasePathEnvironment = `/projects/${projectId}/environments/${environmentId}`

    moduleOptions = [
      ...moduleOptions,
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Application),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/applications/`),
        active: window.location.pathname.includes('applications/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Server),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/servers/`),
        active: window.location.pathname.includes('servers/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.NetworkRule),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/network/`),
        active: window.location.pathname.includes('network/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Cronjob),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/cronjobs/`),
        active: window.location.pathname.includes('cronjobs/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.SshKey),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/ssh-keys/`),
        active: window.location.pathname.includes('ssh-keys/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Daemon),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/daemons/`),
        active: window.location.pathname.includes('daemons/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Service),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/services/`),
        active: window.location.pathname.includes('services/'),
        activeColor: getColor('navigationActiveSection'),
      },
    ]
  }

  return moduleOptions
}
const handleGetActionLabel = (action: SdkModels.Action) => {
  const { InProgress, Pending } = SdkModels.ActionStatus
  const { Deployment, SslCertificate } = SdkModels.ResourceType

  const actionResource = action.resource

  if (action.type === SdkModels.ActionType.Remove) {
    if ([InProgress, Pending].includes(action.status)) {
      return 'Removing action'
    } else if (actionResource.type_human_readable) {
      return `${actionResource.type_human_readable} removed`
    }
  } else if (actionResource.data) {
    return actionResource.data.name
  } else if (actionResource.data === null && actionResource.type) {
    if ([Deployment, SslCertificate].includes(actionResource.type)) {
      return 'Application removed'
    }

    return `${actionResource.type_human_readable} removed`
  }
  return 'Undefined'
}
export const getActionBreadcrumb = (
  openedAction: Action,
  profileId: number | undefined,
  project: ApiResponse<SdkModels.Project>
): Route[] => {
  const isProjectOwner = project?.data.created_by_user?.id === profileId

  if (openedAction !== null) {
    const action = openedAction

    if (action && openedAction.project) {
      const navigateCrumbSettings = getCrumbConfigurationOption(
        openedAction.resource.type
      )

      if (openedAction.environment) {
        const navigateBasePathEnvironment = `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}`

        const actionTypeRemove = openedAction.type === SdkModels.ActionType.Remove

        const handleGetDropdownOptions = () => [
          {
            label: `All ${navigateCrumbSettings.label.toLowerCase()}`,
            onClick: navigateTo(
              `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
            ),
          },
          {
            label: `Add ${navigateCrumbSettings.label.toLowerCase()}`,
            onClick: navigateTo(
              `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/add/`
            ),
          },
        ]

        const handleBreadCrumbNavigateTo = () => {
          return navigateTo(
            `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
          )
        }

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
              .data as unknown as SdkModels.CronJobCreate
            const applicationId = resourceTypesApplication
              ? resource.application_id
              : null

            if (belongApplicationModule && applicationId) {
              const routePath = `${navigateCrumbSettings.navigationPath}/${applicationId}`
              return navigateTo(
                `${navigateBasePathEnvironment}/${routePath}/`
              )
            } else {
              const routePath = `${navigateCrumbSettings.navigationPath}/${openedAction.resource.id}`
              return navigateTo(
                `${navigateBasePathEnvironment}/${routePath}/`
              )
            }
          }
        }
        const profileBreadcrumb = getProfileBreadcrumb(project.data, isProjectOwner)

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
                  onClick: navigateTo(
                    `/projects/${openedAction.project.id}/environments/`
                  ),
                },
                {
                  label: `${openedAction.environment.name}`,
                  list: [],
                  onClick: navigateTo(
                    `/projects/${openedAction.project.id}/environments/${openedAction.environment.id}/`
                  ),
                  icon: {
                    name: 'cubes',
                    bgColor: getColor('environment'),
                  },
                },
                {
                  label: navigateCrumbSettings.label,
                  list: navigationModuleOptions(
                    openedAction.project.id,
                    openedAction.environment.id
                  ),
                  onClick: handleBreadCrumbNavigateTo(),
                  icon: navigateCrumbSettings.icon,
                },
              ],
              subcrumbs: [
                {
                  label: handleGetActionLabel(action),
                  list: handleGetDropdownOptions(),
                  onClick: actionTypeRemove
                    ? undefined
                    : handleSubcrumbNavigateTo(),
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
    refreshInterval: 10000, ...breadcrumbFetchOptions
  })
  const { project } = useProjects(openedAction?.project?.id, breadcrumbFetchOptions)

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (openedAction && project) {
      const routeOptions = getActionBreadcrumb(openedAction, profile?.id, project)

      const currentOptions = routeOptions.find(({ regex }) => location.pathname.match(regex))
      if (currentOptions) setBreadcrumb({ ...currentOptions, path: location.pathname })
    }
  }, [openedAction, actionId, project, profile?.id])
  return null
}

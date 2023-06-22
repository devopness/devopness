import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { BreadcrumbsStyleType } from '../breadcrumb'
import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import { useServices } from 'src/redux/services'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import useService from 'src/services/hooks/service'
import useVariable from 'src/services/hooks/variable'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/add[/]?$',
]

type OpenedServiceEnvironmentId =
  | SdkModels.ServiceReload
  | SdkModels.ServiceUpdateStatus
  | SdkModels.ServiceRestart
interface GetStaticData {
  navigateBasePath: string
  breadcrumbServices: CrumbProps[]
  openedServiceEnvironmentId: (
    service: SdkModels.Service | undefined
  ) => OpenedServiceEnvironmentId
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
}

interface dataProps {
  data: GetStaticData
  service: SdkModels.Service | undefined
  variable: SdkModels.Variable | undefined
  userPermissions: string[] | undefined
  serviceId: string
  serviceTypeHumanReadable: string
  variableId: string
  variableKey: string
  configFileId: string
  configFileKey: string
  restartServiceById: (
    serviceId: number,
    serviceRestart: SdkModels.ServiceRestart
  ) => void
  reloadServiceById: (
    serviceId: number,
    serviceReload: SdkModels.ServiceReload
  ) => void
  updateStatusServiceById: (
    serviceId: number,
    serviceStatusUpdate: SdkModels.ServiceUpdateStatus
  ) => void
}

interface BreadcrumbList {
  regex: string
  data: (props: dataProps) => Route
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  profileId: number | undefined
  projectId: string
  environmentId: string
}

const getStaticData = (
  {
    project,
    environment,
    profileId,
    projectId,
    environmentId
  }: GetStaticDataProps
): GetStaticData => {
  const openedServiceEnvironmentId = (
    service: SdkModels.Service | undefined
  ): OpenedServiceEnvironmentId => {
    return { environment_id: Number(service?.environment?.id) }
  }

  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId

  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'services'
  )

  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Service
  )

  const breadcrumbServices: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(Number(projectId)),
      },
      label: project?.name ?? 'Project',
      onClick: isProjectOwner
        ? navigateTo(path.join(
          '/',
          'projects',
          projectId))
        : navigateTo(path.join(
          '/',
          'projects',
          projectId,
          'environments')),
      list: [],
    },
    {
      label: environment?.name ?? 'Environment',
      list: [],
      onClick: navigateTo(
        path.join(
          '/',
          'projects',
          projectId,
          'environments',
          environmentId)
      ),
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },
    {
      label: 'Services',
      icon: {
        name: 'fillGearFill',
        bgColor: getColor('service'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return {
    navigateBasePath,
    breadcrumbServices,
    breadcrumbsStyle,
    openedServiceEnvironmentId,
    isProjectOwner,
  }
}

const getServersBreadcrumb = (): BreadcrumbList[] => {
  const handleTooltipRemoveOption = (
    userPermissions: string[] | undefined
  ) => {
    if (!userPermissions?.includes('service:delete')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  const handleVariableTooltipRemoveOption = (
    { variable, userPermissions }: {
      variable: SdkModels.Variable | undefined,
      userPermissions: string[] | undefined
    }
  ) => {
    if (variable?.target !== SdkModels.VariableTarget.OsEnvVar) {
      return 'Variable when set to a configuration file cannot be removed'
    }

    if (!userPermissions?.includes('service:update')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
      data: ({
        serviceId,
        data,
        service,
        serviceTypeHumanReadable,
        userPermissions,
        restartServiceById,
        reloadServiceById,
        updateStatusServiceById,
      }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Configuration files',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'files')
                  ),
                },
                {
                  label: 'Variables',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'variables'
                    )
                  ),
                },
              ],
            },
            {
              color: getColor('white'),
              label: 'ACTIONS',
              backgroundColor: getColor('primary'),
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Status',
                  active: !!serviceId,
                  onClick: () => {
                    const serviceEnvironmentId =
                      data.openedServiceEnvironmentId(service)
                    serviceId &&
                      updateStatusServiceById(
                        parseInt(serviceId),
                        serviceEnvironmentId
                      )
                  },
                },
                {
                  label: 'Reload',
                  active: !!serviceId,
                  onClick: () => {
                    const serviceEnvironmentId =
                      data.openedServiceEnvironmentId(service)
                    serviceId &&
                      reloadServiceById(
                        parseInt(serviceId),
                        serviceEnvironmentId
                      )
                  },
                },
                {
                  label: 'Restart',
                  active: !!serviceId,
                  onClick: () => {
                    const serviceEnvironmentId =
                      data.openedServiceEnvironmentId(service)
                    serviceId &&
                      restartServiceById(
                        parseInt(serviceId),
                        serviceEnvironmentId
                      )
                  },
                },
              ],
            },
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: userPermissions?.includes('service:update')
                    ? navigateTo(
                      path.join(
                        data.navigateBasePath,
                        serviceId,
                        'edit'
                      )
                    )
                    : undefined,
                  tooltip: userPermissions?.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('service:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          serviceId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: handleTooltipRemoveOption(userPermissions),
                  disabled: !userPermissions?.includes('service:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'linked-resources'
                    )
                  ),
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link[/]?$',
      data: ({ data, serviceTypeHumanReadable, serviceId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'linked-resources'
                ),
              },
            },
            { label: 'Link to a server', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            { label: 'Linked resources', list: [] },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'LINK TO A SERVER',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serviceId,
                  'linked-resources',
                  'link'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'linked-resources'
                ),
              },
            },
            { label: 'Unlink', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: 'All services',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'Actions',
              borderColor: getColor('service'),
              color: getColor('service'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD SERVICE',
              backgroundColor: getColor('service'),
              borderColor: getColor('service'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/actions[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: 'All services',
              list: [],
              link: { url: data.navigateBasePath },
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: 'All services',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Configuration files',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD CONFIGURATION FILE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serviceId,
                  'files',
                  'add'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/add[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Configuration files',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'files'
                ),
              },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        configFileKey,
        userPermissions,
        configFileId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId)
              ),
            },
            {
              label: configFileKey,
              list: [],
            },
          ],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: userPermissions?.includes('service:update')
                    ? navigateTo(
                      path.join(
                        data.navigateBasePath,
                        serviceId,
                        'files',
                        configFileId,
                        'edit'
                      )
                    )
                    : undefined,
                  tooltip: userPermissions?.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('service:delete')
                    ? navigateTo(
                      path.join(
                        data.navigateBasePath,
                        serviceId,
                        'files',
                        configFileId,
                        'remove'
                      )
                    )
                    : undefined,
                  tooltip: userPermissions?.includes('service:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('service:delete'),
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/edit[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        configFileKey,
        configFileId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: configFileKey,
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'files',
                  configFileId
                ),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/remove[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        configFileKey,
        configFileId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: configFileKey,
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'files',
                  configFileId
                ),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Variables',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD VARIABLE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serviceId,
                  'variables',
                  'add'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/add[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: 'Variables',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'variables'
                ),
              },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        variable,
        variableKey,
        userPermissions,
        variableId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId)
              ),
            },
            {
              label: variableKey,
              list: [],
            },
          ],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: userPermissions?.includes('service:update')
                    ? navigateTo(
                      path.join(
                        data.navigateBasePath,
                        serviceId,
                        'variables',
                        variableId,
                        'edit'
                      )
                    )
                    : undefined,
                  tooltip: userPermissions?.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick:
                    userPermissions?.includes('service:update') &&
                      variable?.target === SdkModels.VariableTarget.OsEnvVar
                      ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          serviceId,
                          'variables',
                          variableId,
                          'remove'
                        )
                      )
                      : undefined,
                  tooltip: handleVariableTooltipRemoveOption(
                    {
                      variable,
                      userPermissions
                    }
                  ),
                  disabled:
                    !userPermissions?.includes('service:update') ||
                    variable?.target !== SdkModels.VariableTarget.OsEnvVar,
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/edit[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable, variableKey, variableId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: variableKey,
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'variables',
                  variableId
                ),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/remove[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable, variableKey, variableId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId),
              },
            },
            {
              label: variableKey,
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'variables',
                  variableId
                ),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useServiceBreadcrumb = (
  {
    projectId,
    ...urlParams
  }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const variableId = urlParams.configFileId || urlParams.variableId || urlParams.subResourceId
  const serviceId = urlParams.serviceId || urlParams.resourceId
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )

  const { data: variable } = useVariable(
    int(variableId),
    {
      revalidateOnFocus: false,
    }
  )

  const { data: service } = useService(
    int(serviceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()
  const { updateStatusServiceById, reloadServiceById, restartServiceById } =
    useServices()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (isCurrentRoute) {
      const routeOptions = getServersBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData({
        project, environment, profileId: profile?.id,
        projectId: String(projectId),
        environmentId: String(environmentId),
      })
      setBreadcrumb({
        ...currentOptions.data({
          data: genericData,
          service,
          variable,
          serviceId: String(serviceId),
          variableId: String(variableId),
          configFileId: String(variableId),
          serviceTypeHumanReadable: service?.type_human_readable ?? 'Service',
          variableKey: variable?.key ?? 'Variable',
          configFileKey: variable?.key ?? 'Configuration File',
          userPermissions: environment?.current_user_permissions,
          restartServiceById: restartServiceById,
          reloadServiceById: reloadServiceById,
          updateStatusServiceById: updateStatusServiceById,
        }),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environment,
    projectId,
    location,
    service,
    serviceId,
    variable,
  ])
  return {}
}

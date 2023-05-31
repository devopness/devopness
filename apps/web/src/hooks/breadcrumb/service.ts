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
    service: SdkModels.Service
  ) => OpenedServiceEnvironmentId
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
}

interface BreadcrumbList {
  regex: string
  data(
    serviceId: string | undefined,
    data: GetStaticData,
    service: SdkModels.Service,
    variable: SdkModels.Variable,
    userPermissions: string[] | undefined,
    restartServiceById: (
      serviceId: number,
      serviceRestart: SdkModels.ServiceRestart
    ) => void,
    reloadServiceById: (
      serviceId: number,
      serviceReload: SdkModels.ServiceReload
    ) => void,
    updateStatusServiceById: (
      serviceId: number,
      serviceStatusUpdate: SdkModels.ServiceUpdateStatus
    ) => void
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number
): GetStaticData => {
  const openedServiceEnvironmentId = (
    service: SdkModels.Service
  ): OpenedServiceEnvironmentId => {
    if (service?.environment?.id) {
      return { environment_id: service.environment.id }
    }

    return { environment_id: Number(undefined) }
  }

  const isProjectOwner = project.created_by_user?.id === profileId

  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/services`
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Service
  )

  const breadcrumbServices: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: `${project.name}`,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`/projects/${project.id}/environments/`),
      list: [],
    },
    {
      label: `${environment.name}`,
      list: [],
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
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
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(project.id, environment.id),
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
    service: SdkModels.Service,
    userPermissions: string[] | undefined
  ) => {
    if (service?.auto_generated) {
      return 'Auto-generated services cannot be removed.'
    }

    if (!userPermissions?.includes('service:delete')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  const handleVariableTooltipRemoveOption = (
    variable: SdkModels.Variable,
    userPermissions: string[] | undefined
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
      data: (
        serviceId,
        data,
        service,
        configFile,
        userPermissions,
        restartServiceById,
        reloadServiceById,
        updateStatusServiceById
      ) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service?.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(
                        path.join(data.navigateBasePath, 'add')
                      ),
                    },
                  ],
                },
              ]
            : [],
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
                    `${data.navigateBasePath}/${serviceId}/files/`
                  ),
                },
                {
                  label: 'Variables',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${serviceId}/variables/`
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
                    ? navigateTo(`${data.navigateBasePath}/${serviceId}/edit/`)
                    : undefined,
                  tooltip: userPermissions?.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick:
                    userPermissions?.includes('service:delete') &&
                    !service?.auto_generated
                      ? navigateTo(
                          `${data.navigateBasePath}/${serviceId}/remove/`
                        )
                      : undefined,
                  tooltip: handleTooltipRemoveOption(service, userPermissions),
                  disabled:
                    !userPermissions?.includes('service:delete') ||
                    service?.auto_generated,
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${serviceId}/linked-resources/`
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
      data: (serviceId, data, service) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(serviceId)),
                  },
                },
                {
                  label: 'Edit',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(service.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(service.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Link to a server', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(service.id)),
                  },
                },
                { label: 'Linked resources', list: [] },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'LINK TO A SERVER',
              onClick: navigateTo(
                `${data.navigateBasePath}/${service.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(service.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(service.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Unlink', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: service.type_human_readable,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(serviceId)),
                  },
                },
                {
                  label: 'Remove',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
      data: (serviceId, data) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/actions/`),
            },
            {
              label: 'ADD SERVICE',
              backgroundColor: getColor('service'),
              borderColor: getColor('service'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/services/actions[/]?$',
      data: (serviceId, data) => ({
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
      data: (serviceId, data) => ({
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
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: `${service?.type_human_readable}`,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, String(serviceId)),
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
                `${data.navigateBasePath}/${serviceId}/files/add/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/add[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(serviceId)),
                  },
                },
                {
                  label: 'Configuration files',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(serviceId),
                      'files'
                    ),
                  },
                },
                { label: 'Add', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+[/]?$',
      data: (serviceId, data, service, configFile, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && configFile
              ? [
                  {
                    label: `${service.type_human_readable}`,
                    list: [
                      {
                        label: 'All services',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                      },
                      {
                        label: 'Add service',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${serviceId}/`
                    ),
                  },
                  {
                    label: configFile.key,
                    list: [],
                  },
                ]
              : [],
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
                        `${data.navigateBasePath}/${serviceId}/files/${configFile?.id}/edit`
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
                        `${data.navigateBasePath}/${serviceId}/files/${configFile?.id}/remove`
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
      data: (serviceId, data, service, configFile) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && configFile
              ? [
                  {
                    label: `${service?.type_human_readable}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(data.navigateBasePath, String(serviceId)),
                    },
                  },
                  {
                    label: configFile.key,
                    list: [],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(serviceId),
                        'files',
                        String(configFile.id)
                      ),
                    },
                  },
                  { label: 'Edit', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/remove[/]?$',
      data: (serviceId, data, service, configFile) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && configFile
              ? [
                  {
                    label: `${service?.type_human_readable}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(data.navigateBasePath, String(serviceId)),
                    },
                  },
                  {
                    label: configFile.key,
                    list: [],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(serviceId),
                        'files',
                        String(configFile.id)
                      ),
                    },
                  },
                  { label: 'Remove', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: `${service?.type_human_readable}`,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add service',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, String(serviceId)),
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
                `${data.navigateBasePath}/${serviceId}/variables/add/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/add[/]?$',
      data: (serviceId, data, service) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: service
            ? [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(serviceId)),
                  },
                },
                {
                  label: 'Variables',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(serviceId),
                      'variables'
                    ),
                  },
                },
                { label: 'Add', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+[/]?$',
      data: (serviceId, data, service, variable, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && variable
              ? [
                  {
                    label: `${service.type_human_readable}`,
                    list: [
                      {
                        label: 'All services',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                      },
                      {
                        label: 'Add service',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${serviceId}/`
                    ),
                  },
                  {
                    label: variable.key,
                    list: [],
                  },
                ]
              : [],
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
                        `${data.navigateBasePath}/${serviceId}/variables/${variable?.id}/edit`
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
                          `${data.navigateBasePath}/${serviceId}/variables/${variable?.id}/remove`
                        )
                      : undefined,
                  tooltip: handleVariableTooltipRemoveOption(
                    variable,
                    userPermissions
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
      data: (serviceId, data, service, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && variable
              ? [
                  {
                    label: `${service?.type_human_readable}`,
                    list: [
                      {
                        label: 'All services',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add service',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(data.navigateBasePath, String(serviceId)),
                    },
                  },
                  {
                    label: variable.key,
                    list: [],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(serviceId),
                        'variables',
                        String(variable.id)
                      ),
                    },
                  },
                  { label: 'Edit', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/remove[/]?$',
      data: (serviceId, data, service, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/variables/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs:
            service && variable
              ? [
                  {
                    label: `${service?.type_human_readable}`,
                    list: [
                      {
                        label: 'All services',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add service',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(data.navigateBasePath, String(serviceId)),
                    },
                  },
                  {
                    label: variable.key,
                    list: [],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(serviceId),
                        'variables',
                        String(variable.id)
                      ),
                    },
                  },
                  { label: 'Remove', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useServiceBreadcrumb = (
  {
    projectId,
    environmentId,
    serviceId,
    configFileId,
    variableId,
    collectionId,
    resourceId,
    subResourceId,
  }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )

  const { data: variable } = useVariable(
    int(configFileId || variableId || subResourceId),
    {
      revalidateOnFocus: false,
    }
  )

  const isServiceRoute = location.pathname.includes('services')

  const { data: service } = useService(
    isServiceRoute ? int(serviceId || resourceId) : undefined,
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()
  const { updateStatusServiceById, reloadServiceById, restartServiceById } =
    useServices()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getServersBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(
        project.data,
        environmentData,
        profile?.id
      )
      setBreadcrumb({
        ...currentOptions.data(
          serviceId || resourceId,
          genericData,
          service,
          variable,
          environmentData.current_user_permissions,
          restartServiceById,
          reloadServiceById,
          updateStatusServiceById
        ),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environmentData,
    projectId,
    location,
    service,
    serviceId,
    resourceId,
    variable,
  ])
  return {}
}

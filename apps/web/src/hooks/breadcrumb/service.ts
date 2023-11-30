import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { BreadcrumbsStyleType } from '../breadcrumb'
import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useService from 'src/services/hooks/service'
import type { ServiceActions } from 'src/services/hooks/service'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/files[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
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

interface GetStaticData {
  navigateBasePath: string
  breadcrumbServices: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
}

interface dataProps {
  data: GetStaticData
  service: SdkModels.Service | undefined
  variable: SdkModels.Variable | undefined
  pipeline: SdkModels.Pipeline | undefined
  userPermissions: string[]
  pipelineId: string
  pipelineName: string
  environmentId: string
  serviceId: string
  serviceTypeHumanReadable: string
  variableId: string
  variableKey: string
  configFileId: string
  configFileKey: string
  serviceActions: ServiceActions
  resourcesCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
}

interface BreadcrumbList {
  regex: string
  data: (props: dataProps) => Route
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  projectId: string
  environmentId: string
  isProjectOwner: boolean
}

const getStaticData = ({
  project,
  environment,
  projectId,
  environmentId,
  isProjectOwner,
}: GetStaticDataProps): GetStaticData => {
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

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
        ? navigateTo(path.join('/', 'projects', projectId))
        : navigateTo(path.join('/', 'projects', projectId, 'environments')),
      list: [],
    },
    {
      label: environment?.name ?? 'Environment',
      list: [],
      onClick: navigateTo(
        path.join('/', 'projects', projectId, 'environments', environmentId)
      ),
      icon: {
        name: 'cubes',
        bgColor: getColor('tailwind.orange.600'),
      },
    },
    {
      label: 'Services',
      icon: {
        name: 'fillGearFill',
        bgColor: getColor('tailwind.brown.400'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return {
    navigateBasePath,
    breadcrumbServices,
    breadcrumbsStyle,
    isProjectOwner,
  }
}

const getServersBreadcrumb = (): BreadcrumbList[] => {
  const handleTooltipRemoveOption = (userPermissions: string[] | undefined) => {
    if (!userPermissions?.includes('service:delete')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  const handleVariableTooltipRemoveOption = ({
    variable,
    userPermissions,
  }: {
    variable: SdkModels.Variable | undefined
    userPermissions: string[] | undefined
  }) => {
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
        environmentId,
        serviceId,
        data,
        serviceTypeHumanReadable,
        userPermissions,
        serviceActions,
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
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId, 'actions')
              ),
            },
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
                    path.join(data.navigateBasePath, serviceId, 'variables')
                  ),
                },
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'ACTIONS',
              typeAction: SubMenuButtonType.Dropdown,
              buttonType: ButtonType.OutlinedSecondary,
              list: [
                {
                  label: 'Status',
                  active: !!serviceId,
                  onClick: () => {
                    serviceActions.updateStatus({
                      serviceId: int(serviceId),
                      environmentId: int(environmentId),
                    })
                  },
                },
                {
                  label: 'Reload',
                  active: !!serviceId,
                  onClick: () => {
                    serviceActions.reload({
                      serviceId: int(serviceId),
                      environmentId: int(environmentId),
                    })
                  },
                },
                {
                  label: 'Restart',
                  active: !!serviceId,
                  onClick: () => {
                    serviceActions.restart({
                      serviceId: int(serviceId),
                      environmentId: int(environmentId),
                    })
                  },
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId, 'run-pipeline')
              ),
            },
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('service:delete')
                    ? navigateTo(
                        path.join(data.navigateBasePath, serviceId, 'remove')
                      )
                    : undefined,
                  tooltip: handleTooltipRemoveOption(userPermissions),
                  disabled: !userPermissions.includes('service:delete'),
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
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: 'Service',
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
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId, 'pipelines', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/run-pipeline[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
              label: 'Pipelines',
              link: {
                url: path.join(data.navigateBasePath, serviceId, 'pipelines'),
              },
              list: [
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        pipelineId,
        pipelineName,
        pipeline,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              label: 'STEPS',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId,
                  'steps'
                )
              ),
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serviceId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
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
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      pipelineId,
                      'edit'
                    )
                  ),
                },
                {
                  label: 'Remove',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      pipelineId,
                      'remove'
                    )
                  ),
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
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({
        data,
        serviceId,
        serviceTypeHumanReadable,
        pipelineId,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        pipelineId,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId
                ),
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/add[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServices,
          subcrumbs: [
            {
              label: serviceTypeHumanReadable,
              list: [
                {
                  label: 'All services',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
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
              label: 'Pipelines',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, serviceId, 'pipelines'),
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
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        serviceId,
        pipelineId,
        data,
        serviceTypeHumanReadable,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps[/]?$',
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
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: 'Steps',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD STEP',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(location.pathname, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        serviceId,
        pipelineId,
        data,
        serviceTypeHumanReadable,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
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
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId,
                  'steps'
                ),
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({
        pipelineId,
        serviceId,
        data,
        serviceTypeHumanReadable,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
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
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serviceId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serviceId, 'pipelines'),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serviceId,
                  'pipelines',
                  pipelineId,
                  'steps'
                ),
              },
            },
            {
              label: 'Add',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ data, serviceTypeHumanReadable, serviceId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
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
            { label: 'Link', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources[/]?$',
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        resourcesCanBeLinkedTo,
      }) => ({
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
              label: 'LINK TO',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              disabled: resourcesCanBeLinkedTo.length === 0,
              tooltip:
                resourcesCanBeLinkedTo.length === 0
                  ? {
                      value: 'This resource does not support linking resources',
                    }
                  : undefined,
              list: resourcesCanBeLinkedTo.map(
                ({ resourceTypePlural, resourceTypeHumanReadablePlural }) => ({
                  label: resourceTypeHumanReadablePlural,
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serviceId,
                      'linked-resources',
                      'link',
                      resourceTypePlural
                    )
                  ),
                })
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ serviceId, data, serviceTypeHumanReadable }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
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
              borderColor: getColor('tailwind.brown.400'),
              color: getColor('tailwind.brown.400'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD SERVICE',
              backgroundColor: getColor('tailwind.brown.400'),
              borderColor: getColor('tailwind.brown.400'),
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/actions[/]?$',
      data: ({ data, serviceTypeHumanReadable, serviceId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/actions[/]?$',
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
              link: { url: `${data.navigateBasePath}/${serviceId}` },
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
                path.join(data.navigateBasePath, serviceId, 'files', 'add')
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
                url: path.join(data.navigateBasePath, serviceId, 'files'),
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
              onClick: navigateTo(path.join(data.navigateBasePath, serviceId)),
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
                  onClick: userPermissions.includes('service:update')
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
                  tooltip: userPermissions.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('service:delete')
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
                  tooltip: userPermissions.includes('service:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('service:delete'),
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
                path.join(data.navigateBasePath, serviceId, 'variables', 'add')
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
                url: path.join(data.navigateBasePath, serviceId, 'variables'),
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
              onClick: navigateTo(path.join(data.navigateBasePath, serviceId)),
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
                  onClick: userPermissions.includes('service:update')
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
                  tooltip: userPermissions.includes('service:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('service:update'),
                },
                {
                  label: 'Remove',
                  onClick:
                    userPermissions.includes('service:update') &&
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
                  tooltip: handleVariableTooltipRemoveOption({
                    variable,
                    userPermissions,
                  }),
                  disabled:
                    !userPermissions.includes('service:update') ||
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
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        variableKey,
        variableId,
      }) => ({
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
      data: ({
        serviceId,
        data,
        serviceTypeHumanReadable,
        variableKey,
        variableId,
      }) => ({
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
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const variableId =
    urlParams.subResourceType && urlParams.subResourceType !== 'pipelines'
      ? urlParams.subResourceId
      : urlParams.configFileId || urlParams.variableId
  const serviceId = urlParams.serviceId || urlParams.resourceId
  const pipelineId = urlParams.pipelineId || urlParams.subResourceId
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )

  const { data: variable } = useVariable(int(variableId), {
    revalidateOnFocus: false,
  })

  const { data: service, serviceActions } = useService(
    int(serviceId),
    breadcrumbFetchOptions
  )
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()
  const { data: staticServiceData } = useStaticResourceType('service')

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getServersBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project,
      environment,
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
    })
    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        service,
        variable,
        pipelineId: pipelineId ?? '',
        environmentId: environmentId ? String(environmentId) : '',
        serviceId: serviceId ? String(serviceId) : '',
        variableId: variableId ? String(variableId) : '',
        configFileId: variableId ? String(variableId) : '',
        serviceTypeHumanReadable: service?.type_human_readable ?? 'Service',
        variableKey: variable?.key ?? 'Variable',
        configFileKey: variable?.key ?? 'Configuration File',
        pipelineName: pipeline?.name ?? 'Pipeline',
        pipeline,
        userPermissions: environment?.current_user_permissions ?? [],
        serviceActions,
        resourcesCanBeLinkedTo:
          staticServiceData?.can_be_parent_of
            .concat(staticServiceData.can_be_child_of)
            .filter(({ can_be_linked }) => can_be_linked)
            /**
             * TODO: remove this filter when API is able to list ssl certificates from environment
             *
             * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
             */
            .filter(({ resource_type }) => resource_type !== 'ssl-certificate')
            .map(
              ({
                resource_type,
                resource_type_human_readable,
                resource_type_human_readable_plural,
              }) => ({
                resourceTypePlural: `${resource_type}s`,
                resourceTypeHumanReadablePlural:
                  resource_type_human_readable_plural ??
                  `${resource_type_human_readable}s`,
              })
            )
            .sort(
              (
                { resourceTypeHumanReadablePlural: left },
                { resourceTypeHumanReadablePlural: right }
              ) => {
                if (left < right) return -1
                if (left > right) return 1
                return 0
              }
            ) ?? [],
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    location.pathname,
    project,
    projectId,
    profile,
    environment,
    environmentId,
    variable,
    variableId,
    service,
    serviceId,
    variable,
    variableId,
    pipeline,
    pipelineId,
  ])
  return {}
}

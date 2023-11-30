import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import { getPipelineIdFromParams, getVariableIdFromParams } from './application'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import type { DropdownOption } from 'src/components/Dropdown'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { BreadcrumbStateType } from 'src/redux/breadcrumb/reducer'
import type { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useServer from 'src/services/hooks/server'
import type { ServerActions } from 'src/services/hooks/server'
import { useStaticCloudProviderServices } from 'src/services/hooks/staticCloudProviderServices'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions+/targets[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbServers: CrumbProps[]
  serverActionOptions: DropdownOption[]
}

interface DataProps {
  data: GetStaticData
  server: SdkModels.Server | undefined
  serverCloudProviderServicesStaticData:
    | SdkModels.CloudProviderServiceResourceType
    | undefined
  pipeline:
    | (ReturnType<typeof usePipeline>['data'] & {
        actions: PipelineActions
      })
    | undefined
  serverId: string
  pipelineId: string
  variableId: string

  serverName: string
  pipelineName: string
  variableName: string

  userPermissions: string[]

  variable: SdkModels.Variable | undefined
  serverActions: ServerActions
  actions: {
    pipeline: PipelineActions
    server: ServerActions
  }
  resourcesCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
}

interface BreadcrumbList {
  regex: string
  data(props: DataProps): Pick<BreadcrumbStateType, 'regex' | 'meta'>
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  projectId: string
  environmentId: string
  isProjectOwner: boolean
  variableId: string
}

const getStaticData = ({
  project,
  environment,
  projectId,
  environmentId,
  isProjectOwner,
  variableId,
}: GetStaticDataProps): GetStaticData => {
  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'servers'
  )
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbServers: CrumbProps[] = [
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
      onClick: navigateTo(
        path.join('/', 'projects', projectId, 'environments', environmentId)
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('tailwind.orange.600'),
      },
    },
    {
      label: 'Servers',
      icon: {
        name: 'server',
        bgColor: getColor('tailwind.blue.500'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]
  const serverActionOptions: DropdownOption[] = []
  return { navigateBasePath, breadcrumbServers, serverActionOptions }
}

const getServersBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Server
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
      data: ({
        serverId,
        data,
        serverName,
        actions,
        serverCloudProviderServicesStaticData,
      }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'TARGET ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'actions', 'targets')
              ),
            },
            {
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'actions')
              ),
            },
            {
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Variables',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'variables')
                  ),
                },
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'ACTIONS',
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Start',
                  onClick: () => actions.server.startServer(int(serverId)),
                },
                {
                  label: 'Stop',
                  onClick: () => actions.server.stopServer(int(serverId)),
                },
                {
                  label: 'Restart',
                  onClick: () => actions.server.restartServer(int(serverId)),
                },
                {
                  label: 'Status',
                  onClick: () => actions.server.getServerStatus(int(serverId)),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'run-pipeline')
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
                    path.join(data.navigateBasePath, serverId, 'edit')
                  ),
                },
                {
                  label:
                    serverCloudProviderServicesStaticData
                      ?.operation_custom_settings?.operation_human_readable ||
                    'Remove',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'remove')
                  ),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/run-pipeline[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: path.join(data.navigateBasePath, serverId, 'pipelines'),
              },
              list: [
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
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
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [],
              onClick: navigateTo(path.join(data.navigateBasePath, serverId)),
            },
            { label: 'Connect', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Variables',
              list: data.serverActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'run-pipeline')
              ),
            },
            {
              label: 'ADD VARIABLE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'variables', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/add[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Variables',
              list: data.serverActionOptions,
              link: {
                url: path.join(data.navigateBasePath, serverId, 'variables'),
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+[/]?$',
      data: ({
        variableId,
        serverId,
        data,
        serverName,
        variableName,
        userPermissions,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: variableName,
              list: data.serverActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'run-pipeline')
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
                  onClick: userPermissions.includes('server:update')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          serverId,
                          'variables',
                          variableId,
                          'edit'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('server:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('server:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('server:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          serverId,
                          'variables',
                          variableId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('server:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('server:delete'),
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/edit[/]?$',
      data: ({ serverId, variableId, data, serverName, variableName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: variableName,
              list: data.serverActionOptions,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/remove[/]?$',
      data: ({ serverId, variableId, data, serverName, variableName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],

              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: variableName,
              list: data.serverActionOptions,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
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
                path.join(data.navigateBasePath, serverId, 'pipelines', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        serverId,
        data,
        serverName,
        pipeline,
        pipelineId,
        pipelineName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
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
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serverId,
                  'pipelines',
                  pipelineId,
                  'actions'
                )
              ),
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  serverId,
                  'pipelines',
                  pipelineId,
                  'steps'
                )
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
                      serverId,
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
                      serverId,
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({ serverId, pipelineId, data, serverName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, serverId, 'run-pipeline')
              ),
            },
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ serverId, pipelineId, data, serverName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
                  serverId,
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, serverId, data, serverName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId, 'pipelines'),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ serverId, data, pipelineId, pipelineName, serverName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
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
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ serverId, data, serverName, pipelineName, pipelineId }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({ serverId, data, pipelineId, pipelineName, serverName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
            { label: 'Actions', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
      data: ({ serverId, data, serverName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Pipelines',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, serverId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId, 'pipelines'),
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
      data: ({ data, serverName, serverId, resourcesCanBeLinkedTo }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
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
                      serverId,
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ data, serverName, serverId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ data, serverName, serverId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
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
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/edit[/]?$',
      data: ({ data, serverName, serverId }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: 'All servers',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'Actions',
              borderColor: getColor('tailwind.blue.500'),
              color: getColor('tailwind.blue.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD SERVER',
              backgroundColor: getColor('tailwind.blue.500'),
              borderColor: getColor('tailwind.blue.500'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: 'All servers',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions[/]?$',
      data: ({ data, serverName, serverId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${serverId}` },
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions+/targets[/]?$',
      data: ({ data, serverName, serverId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions+/targets[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${serverId}` },
            },
            {
              label: 'Targets',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: 'All servers',
              list: [],
              link: {
                url: path.join(data.navigateBasePath),
              },
              onClick: navigateTo(data.navigateBasePath),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
      data: ({
        serverId,
        data,
        serverName,
        serverCloudProviderServicesStaticData,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: serverName,
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label:
                serverCloudProviderServicesStaticData?.operation_custom_settings
                  ?.operation_human_readable || 'Remove',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useServersBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const serverId = urlParams.serverId || urlParams.resourceId
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({ params: urlParams })
  const variableId = getVariableIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: server, serverActions } = useServer(
    int(serverId),
    breadcrumbFetchOptions
  )
  const { data: staticData } = useStaticCloudProviderServices(
    server?.cloud_service_code
  )
  const serverCloudProviderServicesStaticData =
    staticData?.data.resource_types?.find(
      (resourceTypeData) =>
        resourceTypeData?.devopness_resource_type ===
        SdkModels.ResourceType.Server
    )
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: variable } = useVariable(int(variableId))
  const { data: staticServerData } = useStaticResourceType('server')
  const { setBreadcrumb } = useBreadcrumb()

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
      variableId: variableId ? String(variableId) : '',
    })
    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        pipelineId: pipelineId ? String(pipelineId) : '',
        variableId: variableId ? String(variableId) : '',
        variableName: variable?.key ?? 'Variable',
        userPermissions: environment?.current_user_permissions ?? [],
        variable,
        pipelineName: pipeline?.name ?? 'Pipeline',
        server,
        serverCloudProviderServicesStaticData,
        serverId: serverId ? String(serverId) : '',
        serverName: server?.hostname ?? 'Server',
        serverActions,
        actions: {
          server: serverActions,
          pipeline: {
            addPipelineAction,
          },
        },
        resourcesCanBeLinkedTo:
          staticServerData?.can_be_parent_of
            .concat(staticServerData.can_be_child_of)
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
    location,
    project,
    serverCloudProviderServicesStaticData,
    projectId,
    profile,
    environment,
    environmentId,
    variable,
    variableId,
    pipeline,
    pipelineId,
    server,
    serverId,
  ])
  return {}
}

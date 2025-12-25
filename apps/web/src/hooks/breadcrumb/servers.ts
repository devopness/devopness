import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  getPipelineIdFromParams,
  getVariableIdFromParams,
} from './'
import type { BreadCrumbOption } from 'src/components/BreadCrumbs'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { RouteParams as Params } from 'src/constants/routes'
import { useBreadcrumb } from 'src/context/breadcrumb.context'
import type { BreadcrumbStateType } from 'src/context/breadcrumb.context'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useServer from 'src/services/hooks/server'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/actions/targets[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/actions[/]?$',
]

interface GetStaticData {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/servers'
  breadcrumbServers: BreadCrumbOption[]
}

interface DataProps {
  data: GetStaticData
  serverCloudProviderServicesStaticData:
    | SdkModels.CloudProviderServiceResourceType
    | undefined
  serverId: string
  pipelineId: string
  variableId: string
  serverName: string
  pipelineName: string
  variableName: string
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
}: GetStaticDataProps): GetStaticData => {
  const navigateBasePath = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
    'servers',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({
    project,
    isProjectOwner,
  })

  const breadcrumbServers: BreadCrumbOption[] = [
    profileBreadcrumb,
    {
      badge: {
        backgroundColor: getMiniCardBackground(Number(projectId)),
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
      badge: {
        icon: true,
        name: 'cubes',
        backgroundColor: getColor('orange.600'),
      },
    },
    {
      label: 'Servers',
      badge: {
        icon: true,
        name: 'server',
        backgroundColor: getColor('blue.500'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]
  return {
    navigateBasePath,
    breadcrumbServers,
  }
}

const getServersBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption('servers')

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
      data: ({ data, serverName }) => ({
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
          submenu: {
            deploy: true,
            actions: true,
            edit: true,
            remove: true,
          },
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
                url: joinPaths([
                  data.navigateBasePath,
                  serverId as ':serverId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      'pipelines',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Run Pipeline',
              list: [],
            },
          ],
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
            {
              label: 'Connect',
              list: [],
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
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  serverId as ':serverId',
                  '#variables',
                ]),
              },
              list: [],
            },
            {
              label: 'Add',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/variables/[0-9]+[/]?$',
      data: ({ serverId, data, serverName, variableName }) => ({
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
                  activeColor: getColor('purple.400'),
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
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: false,
            edit: true,
            remove: true,
          },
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
                  activeColor: getColor('purple.400'),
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
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
                  'variables',
                  variableId
                ),
              },
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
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
                  activeColor: getColor('purple.400'),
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
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      serverId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  serverId,
                  'variables',
                  variableId
                ),
              },
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({ serverId, data, serverName, pipelineName }) => ({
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
          submenu: {
            deploy: true,
            actions: true,
            edit: true,
            remove: true,
            steps: true,
          },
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
          submenu: {
            deploy: true,
            add: true,
          },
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
              label: 'Add',
              list: [],
            },
          ],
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
            {
              label: 'Edit',
              list: [],
            },
          ],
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
                    joinPaths([
                      data.navigateBasePath,
                      serverId as ':serverId',
                      '#pipelines',
                    ])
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
            {
              label: 'Actions',
              list: [],
            },
          ],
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
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  serverId as ':serverId',
                  '#pipelines',
                ]),
              },
              list: [],
            },
            {
              label: 'Add',
              list: [],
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
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  serverId as ':serverId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            {
              label: 'Link',
              list: [],
            },
          ],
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
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  serverId as ':serverId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            {
              label: 'Unlink',
              list: [],
            },
          ],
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
            {
              label: 'Edit',
              list: [],
            },
          ],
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
          submenu: {
            actions: true,
            add: true,
          },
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
              link: {
                url: data.navigateBasePath,
              },
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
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
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'target actions',
              borderColor: getColor('purple.800'),
              color: getColor('purple.800'),
              buttonType: 'outlinedAuxiliary',
              typeAction: SubMenuButtonType.NavigationLink,
              url: path.join(
                data.navigateBasePath,
                serverId,
                'actions',
                'targets'
              ),
            },
          ],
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
              link: {
                url: path.join(data.navigateBasePath, serverId),
              },
            },
            {
              label: 'Actions',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, serverId, 'actions'),
              },
            },
            {
              label: 'Targets',
              list: [],
            },
          ],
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
            {
              label: 'Add',
              list: [],
            },
          ],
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
  const serverId =
    urlParams.serverId ??
    (urlParams.parentResourceType === 'servers'
      ? urlParams.parentResourceId
      : urlParams.resourceType === 'servers'
        ? urlParams.resourceId
        : undefined)
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({
    params: urlParams,
  })
  const variableId = getVariableIdFromParams({
    params: urlParams,
  })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: server } = useServer(int(serverId), breadcrumbFetchOptions)
  const { data: staticData } = useStaticCloudProviderServices(
    server?.cloud_service_code
  )
  const serverCloudProviderServicesStaticData =
    staticData?.data.resource_types?.find(
      (resourceTypeData) =>
        resourceTypeData?.devopness_resource_type ===
        SdkModels.ResourceType.Server
    )
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: variable } = useVariable({
    variableId: int(variableId),
  })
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
        pipelineId: pipelineId ? String(pipelineId) : '',
        variableId: variableId ? String(variableId) : '',
        variableName: variable?.key ?? 'Variable',
        pipelineName: pipeline?.name ?? 'Pipeline',
        serverCloudProviderServicesStaticData,
        serverId: serverId ? String(serverId) : '',
        serverName: server?.hostname ?? 'Server',
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    location.pathname,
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

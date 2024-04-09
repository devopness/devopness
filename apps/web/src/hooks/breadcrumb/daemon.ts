import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  getPipelineIdFromParams,
  navigationModuleOptions,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  getResourceIdFromParams,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/daemons'
  breadcrumbDaemons: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  daemonId: string
  daemonName: string
}

interface BreadcrumbList {
  regex: string
  data(props: DataProps): Route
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
}: GetStaticDataProps): GetStaticDataType => {
  const navigateBasePath = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
    'daemons',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbDaemons: CrumbProps[] = [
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
      label: 'Daemons',
      icon: {
        name: 'eye2Line',
        bgColor: getColor('tailwind.cyan.950'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return { navigateBasePath, breadcrumbDaemons, isProjectOwner }
}

const getDaemonsBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Daemon
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
      data: ({ data, daemonName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: {
              getStatus: true,
              restart: true,
              previousActions: true,
            },
            edit: true,
            remove: true,
          },
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  daemonId as ':daemonId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  daemonId as ':daemonId',
                  '#pipelines',
                ]),
              },
              list: [],
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({ data, pipelineId, pipelineName, daemonId, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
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
            actions: {
              previousActions: true,
            },
            edit: true,
            remove: true,
          },
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              label: 'steps',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  daemonId,
                  'pipelines',
                  pipelineId,
                  'steps'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({ data, pipelineId, pipelineName, daemonId, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
                  'pipelines',
                  pipelineId
                ),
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
      regex:
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ data, pipelineName, pipelineId, daemonId, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({ daemonId, pipelineId, data, daemonName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
          submenu: { deploy: true },
          submenuButtons: [
            {
              label: 'add step',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(location.pathname, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ daemonId, pipelineId, data, daemonName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
                  daemonId,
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, daemonId, data, daemonName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId, 'pipelines'),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ daemonId, data, pipelineId, pipelineName, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
                      daemonId as ':daemonId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
      data: ({ daemonName, daemonId, data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ daemonName, data, daemonId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  daemonId as ':daemonId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            { label: 'Link', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  daemonId as ':daemonId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            { label: 'Unlink', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.cyan.950'),
              color: getColor('tailwind.cyan.950'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add daemon',
              backgroundColor: getColor('tailwind.cyan.950'),
              borderColor: getColor('tailwind.cyan.950'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
      data: ({ data, daemonName, daemonId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${daemonId}` },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useDaemonsBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const daemonId =
    urlParams.daemonId || getResourceIdFromParams('daemons', urlParams)
  const pipelineId = getPipelineIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: daemon } = useDaemon(int(daemonId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getDaemonsBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project: project,
      environment,
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
    })
    setBreadcrumb({
      ...currentOptions.data({
        daemonId: daemonId ? String(daemonId) : '',
        data: genericData,
        daemonName: daemon?.name ?? 'Daemon',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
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
    daemon,
    daemonId,
    pipeline,
    pipelineId,
  ])
  return {}
}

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
import useEnvironment from 'src/services/hooks/environment'
import useNetworkRule from 'src/services/hooks/networkRule'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/network-rules'
  breadcrumbNetworks: CrumbProps[]
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  networkRuleId: string
  networkRuleName: string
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
    'network-rules',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbNetworks: CrumbProps[] = [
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
      label: 'Network rules',
      icon: {
        name: 'security',
        bgColor: getColor('tailwind.orange.500'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return { navigateBasePath, breadcrumbNetworks }
}

const getNetworkRuleBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.NetworkRule
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
      data: ({ data, networkRuleName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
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
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All network rules',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.orange.500'),
              color: getColor('tailwind.orange.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add network rule',
              backgroundColor: getColor('tailwind.orange.500'),
              borderColor: getColor('tailwind.orange.500'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
      data: ({ data }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All network rules',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Actions', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/actions[/]?$',
      data: ({ data, networkRuleName, networkRuleId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${networkRuleId}` },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All network rules',
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'add network rule',
              backgroundColor: getColor('tailwind.orange.500'),
              borderColor: getColor('tailwind.orange.500'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
      data: ({ data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath),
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/run-pipeline[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkRuleId as ':networkRuleId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkRuleId as ':networkRuleId',
                      'pipelines',
                      'add',
                    ])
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/add[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All Network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkRuleId as ':networkRuleId',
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        networkRuleId,
        pipelineId,
        data,
        networkRuleName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        networkRuleId,
        pipelineId,
        data,
        networkRuleName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
                  networkRuleId,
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({
        pipelineId,
        networkRuleId,
        data,
        networkRuleName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
                  networkRuleId,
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
        'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        networkRuleId,
        networkRuleName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All Network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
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
                  networkRuleId,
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
        'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({
        data,
        pipelineName,
        pipelineId,
        networkRuleId,
        networkRuleName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All Network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
        'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({
        data,
        pipelineName,
        pipelineId,
        networkRuleId,
        networkRuleName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All Network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
        'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({
        networkRuleId,
        data,
        pipelineId,
        pipelineName,
        networkRuleName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All Network rules',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
                      networkRuleId as ':networkRuleId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkRuleId as ':networkRuleId',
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkRuleId as ':networkRuleId',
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkRuleName,
              list: [
                {
                  label: 'All network rules',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkRuleId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All network rules',
              list: [],
              link: {
                url: path.join(data.navigateBasePath),
              },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useNetworkRuleBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const networkRuleId =
    urlParams.networkRuleId ||
    getResourceIdFromParams('network-rules', urlParams)
  const pipelineId = getPipelineIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: networkRule } = useNetworkRule(
    int(networkRuleId),
    breadcrumbFetchOptions
  )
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

    const routeOptions = getNetworkRuleBreadcrumb()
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
        networkRuleId: networkRuleId ? String(networkRuleId) : '',
        networkRuleName: networkRule?.name ?? 'Network Rule',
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
    networkRule,
    networkRuleId,
    pipeline,
    pipelineId,
  ])
  return {}
}

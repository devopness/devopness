import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import {
  getPipelineIdFromParams,
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useEnvironment from 'src/services/hooks/environment'
import { useNetwork } from 'src/services/hooks/network/network'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/networks[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/networks'
  breadcrumbNetworks: CrumbProps[]
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  networkId: string
  networkName: string
  subnetId: string
  subnetName: string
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
    'networks',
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
      label: 'Networks',
      icon: {
        name: 'network',
        bgColor: getColor('tailwind.cyan.350'),
        iconSize: 20,
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return { navigateBasePath, breadcrumbNetworks }
}

const getNetworkBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Network
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/networks[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/networks[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All networks',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.purple.500'),
              color: getColor('tailwind.purple.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add network',
              backgroundColor: getColor('tailwind.purple.500'),
              borderColor: getColor('tailwind.purple.500'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/networks+/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/networks+/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All networks',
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
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+[/]?$',
      data: ({ networkId, data, networkName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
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
            edit: false,
            remove: true,
          },
          submenuButtons: [
            {
              label: 'subnets',
              color: getColor('tailwind.gray.400'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedAuxiliary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'subnets')
              ),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/remove[/]?$',
      data: ({ networkId, data, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All networks',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, networkId) },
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/run-pipeline[/]?$',
      data: ({ networkId, data, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkId as ':networkId',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/add[/]?$',
      data: ({ networkId, data, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({ data, pipelineId, pipelineName, networkId, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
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
            settings: false,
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
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({ data, pipelineName, pipelineId, networkId, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ data, pipelineName, pipelineId, networkId, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({ networkId, pipelineId, data, networkName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ networkId, pipelineId, data, networkName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, networkId, data, networkName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
                  networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ networkId, data, pipelineId, pipelineName, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
                      networkId as ':networkId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/link/[a-z-][/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/link/[a-z-][/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: 'All networks',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, networkId) },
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: 'Subnets',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.cyan.350'),
              color: getColor('tailwind.cyan.350'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  'actions'
                )
              ),
            },
            {
              label: 'add subnet',
              backgroundColor: getColor('tailwind.cyan.350'),
              borderColor: getColor('tailwind.cyan.350'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'subnets', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/add[/]?$',
      data: ({ data, networkId, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: 'Subnets',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, networkId, 'subnets'),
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
      data: ({ networkId, data, networkName, subnetName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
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
            edit: false,
            remove: true,
          },
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
      data: ({ networkId, data, networkName, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/actions[/]?$',
      data: ({ data, networkName, networkId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, networkId) },
            },
            {
              label: 'Subnets',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, networkId, 'subnets'),
              },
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
      data: ({ data, networkName, networkId, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, networkId) },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/run-pipeline[/]?$',
      data: ({ networkId, data, networkName, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
                  'subnets',
                  subnetId as ':subnetId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
      data: ({ networkId, data, networkName, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
                  'subnets',
                  subnetId as ':subnetId',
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
        'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        networkId,
        networkName,
        subnetName,
        subnetId,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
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
            actions: false,
            settings: false,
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
                  networkId,
                  'subnets',
                  subnetId,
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
        'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({
        data,
        pipelineName,
        pipelineId,
        networkId,
        networkName,
        subnetId,
        subnetName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        subnetName,
        subnetId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        subnetName,
        subnetId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
                  networkId,
                  'subnets',
                  subnetId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({
        pipelineId,
        networkId,
        data,
        networkName,
        pipelineName,
        subnetId,
        subnetName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
                  networkId,
                  'subnets',
                  subnetId,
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
        'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({
        networkId,
        data,
        pipelineId,
        pipelineName,
        networkName,
        subnetId,
        subnetName,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
                      networkId as ':networkId',
                      'subnets',
                      subnetId as ':subnetId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ data, networkName, networkId, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ data, networkName, networkId, subnetName, subnetId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: [
            {
              label: networkName,
              list: [
                {
                  label: 'All networks',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add network',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: subnetName,
              list: [
                {
                  label: 'All subnets',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'subnets')
                  ),
                },
                {
                  label: 'Add subnet',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  networkId as ':networkId',
                  'subnets',
                  subnetId as ':subnetId',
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
  ]
}

function getSubnetIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'subnetId'
    | 'resourceId'
    | 'resourceType'
    | 'subResourceType'
    | 'subResourceId'
  >
}) {
  const subnetResourceTypesPlural = [
    'subnets',
  ]
  const { subResourceType, resourceType } = params
  if (
    isDefined(resourceType) &&
    subnetResourceTypesPlural.includes(resourceType)
  )
    return params.resourceId
  if (
    isDefined(subResourceType) &&
    subnetResourceTypesPlural.includes(subResourceType)
  )
    return params.subResourceId
  return params.subnetId
}

function getNetworkIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'networkId'
    | 'parentResourceType'
    | 'parentResourceId'
    | 'resourceType'
    | 'resourceId'
  >
}) {
  const resourceType = params.resourceType as ResourceTypePlural | undefined
  if (isDefined(resourceType) && resourceType === 'networks')
    return params.resourceId

  const parentResourceType = params.parentResourceType as
    | ResourceTypePlural
    | undefined
  if (isDefined(parentResourceType) && parentResourceType === 'networks')
    return params.parentResourceId

  return params.networkId
}

export const useNetworkBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const networkId = getNetworkIdFromParams({ params: urlParams })
  const pipelineId = getPipelineIdFromParams({ params: urlParams })
  const subnetId = getSubnetIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: network } = useNetwork(int(networkId), breadcrumbFetchOptions)
  const { data: subnet } = useSubnet(int(subnetId), breadcrumbFetchOptions)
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

    const routeOptions = getNetworkBreadcrumb()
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
        networkId: networkId ? String(networkId) : '',
        networkName: network?.name ?? 'Network',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
        subnetId: subnetId ? String(subnetId) : '',
        subnetName: subnet?.name ?? 'Subnet',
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
    network,
    networkId,
    pipeline,
    pipelineId,
    subnet,
    subnetId,
  ])
  return {}
}

import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import startCase from 'lodash/startCase'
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
  getPipelineStepIdFromParams,
} from './'
import type { BreadCrumbOption } from 'src/components/BreadCrumbs'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { useBreadcrumb } from 'src/context/breadcrumb.context'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import useEnvironment from 'src/services/hooks/environment'
import { useNetwork } from 'src/services/hooks/network/network'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import useProject from 'src/services/hooks/project'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/networks'
  breadcrumbNetworks: BreadCrumbOption[]
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  networkId: string
  networkName: string
  resourceOperation: string
  subnetId: string
  subnetName: string
  pipelineStepName: string
  pipelineStepId: string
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
  const profileBreadcrumb = getProfileBreadcrumb({
    project,
    isProjectOwner,
  })

  const breadcrumbNetworks: BreadCrumbOption[] = [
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
      label: 'Networks',
      badge: {
        icon: true,
        name: 'network',
        backgroundColor: getColor('cyan.300'),
        size: 20,
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return {
    navigateBasePath,
    breadcrumbNetworks,
  }
}

const getNetworkBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')

  return [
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
          submenu: {
            actions: true,
            add: true,
          },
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
                url: path.join(data.navigateBasePath, networkId, '#subnets'),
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
            deploy: false,
            actions: true,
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
              label: 'Remove',
              list: [],
            },
          ],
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
              link: {
                url: path.join(data.navigateBasePath, networkId),
              },
            },
            {
              label: 'Subnets',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, networkId, '#subnets'),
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/[a-z-]+[/]?$',
      data: ({
        networkId,
        data,
        networkName,
        resourceOperation,
        subnetName,
        subnetId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/[a-z-]+[/]?$',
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
              label: resourceOperation,
              list: [],
            },
          ],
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
        'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
            deploy: false,
            actions: false,
            edit: true,
            remove: true,
          },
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$',
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        subnetName,
        subnetId,
        pipelineStepName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$',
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
              label: pipelineStepName,
              list: [],
            },
          ],
          submenu: {
            deploy: false,
            edit: false,
            remove: true,
          },
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$',
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        subnetName,
        subnetId,
        pipelineStepName,
        pipelineStepId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$',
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
              label: pipelineStepName,
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/:id/pipelines/:id/steps/:id/edit',
                      '../../../',
                      '#steps',
                    ])
                  ),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/:id/pipelines/:id/steps/:id/edit',
                      '../../',
                      'add',
                    ])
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
                  pipelineId,
                  'steps',
                  pipelineStepId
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        subnetName,
        subnetId,
        pipelineStepName,
        pipelineStepId,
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
              label: pipelineStepName,
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/:id/pipelines/:id/steps/:id/remove',
                      '../../../',
                      '#steps',
                    ])
                  ),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/:id/pipelines/:id/steps/:id/remove',
                      '../../',
                      'add',
                    ])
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
                  pipelineId,
                  'steps',
                  pipelineStepId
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
                  '#steps'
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
                    path.join(data.navigateBasePath, networkId, '#subnets')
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
            {
              label: 'Unlink',
              list: [],
            },
          ],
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
  profile: SdkModels.UserMe | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const networkId = getNetworkIdFromParams({
    params: urlParams,
  })
  const pipelineId = getPipelineIdFromParams({
    params: urlParams,
  })
  const subnetId = getSubnetIdFromParams({
    params: urlParams,
  })
  const pipelineStepId = getPipelineStepIdFromParams({
    params: urlParams,
  })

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
  const { data: pipelineStep } = usePipelineStep({
    pipelineId: int(pipelineId),
    stepId: int(pipelineStepId),
    options: breadcrumbFetchOptions,
  })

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

    /**
     * Converts the last segment of the URL path into a human-readable operation name.
     *
     * For example:
     * - URL "/some/path/add-user" becomes "Add User"
     * - URL "/some/path/delete-item" becomes "Delete Item"
     *
     * @returns {string} The formatted operation name, or "Operation" if no path segment exists
     *
     * How it works:
     * 1. window.location.pathname - Gets the current URL path
     * 2. split('/') - Splits the path into segments using '/' as separator
     * 3. filter(Boolean) - Removes empty segments
     * 4. at(-1) - Gets the last segment
     * 5. replaceAll('-', ' ') - Replaces all dashes with spaces
     * 6. startCase() - Capitalizes first letter of each word
     * 7. ?? 'Operation' - Falls back to "Operation" if the path is empty/undefined
     */
    const resourceOperationFromUrl = startCase(
      window.location.pathname
        .split('/')
        .filter(Boolean)
        .at(-1)
        ?.replaceAll('-', ' ') ?? 'Operation'
    )
    const resourceOperation =
      pipeline?.operation_human_readable ?? resourceOperationFromUrl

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
        networkId: networkId ?? '',
        networkName: network?.name ?? label.network,
        pipelineId: pipelineId ?? '',
        pipelineName: pipeline?.name ?? label.pipeline,
        resourceOperation,
        subnetId: subnetId ?? '',
        subnetName: subnet?.name ?? label.subnet,
        pipelineStepName: pipelineStep?.name ?? label.step,
        pipelineStepId: pipelineStepId ?? '',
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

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
import { useNetwork } from 'src/services/hooks/network/network'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/networks[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks+/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbNetworks: CrumbProps[]
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  pipeline:
    | (ReturnType<typeof usePipeline>['data'] & {
        actions: PipelineActions
      })
    | undefined
  network: SdkModels.Network | undefined
  environment: SdkModels.Environment | undefined
  userPermissions: string[]
  networkId: string
  networkName: string
  resourcesNetworkCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
  resourcesSubnetCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
  subnetId: string
  subnetName: string
  subnet: SdkModels.Subnet | undefined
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
  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'networks'
  )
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
              label: 'Actions',
              borderColor: getColor('tailwind.purple.500'),
              color: getColor('tailwind.purple.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD NETWORK',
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
          submenuButtons: [
            {
              label: 'ACTIONS',
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'actions')
              ),
            },
            {
              label: 'SETTINGS',
              color: getColor('gray30'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'SUBNETS',
              color: getColor('gray30'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedAuxiliary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'subnets')
              ),
            },
            {
              label: 'DEPLOY',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'run-pipeline')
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
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkId, 'remove')
                  ),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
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
                url: path.join(data.navigateBasePath, networkId, 'pipelines'),
              },
              list: [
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
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines[/]?$',
      data: ({ networkId, data, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines[/]?$',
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
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'pipelines', 'add')
              ),
            },
          ],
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
              list: [],
              link: {
                url: path.join(data.navigateBasePath, networkId, 'pipelines'),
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        networkId,
        networkName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
                      networkId,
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
                      networkId,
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
      data: ({
        networkId,
        pipelineId,
        data,
        networkName,
        pipelineName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkId, 'run-pipeline'),
                {
                  state: { pipeline: JSON.stringify(pipeline) },
                }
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
                    path.join(data.navigateBasePath, networkId, 'pipelines')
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources[/]?$',
      data: ({
        data,
        networkName,
        networkId,
        resourcesNetworkCanBeLinkedTo,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/linked-resources[/]?$',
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
            { label: 'Linked resources', list: [] },
          ],
          submenuButtons: [
            {
              label: 'LINK TO',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              disabled: resourcesNetworkCanBeLinkedTo.length === 0,
              tooltip:
                resourcesNetworkCanBeLinkedTo.length === 0
                  ? {
                      value: 'This resource does not support linking resources',
                    }
                  : undefined,
              list: resourcesNetworkCanBeLinkedTo.map(
                ({ resourceTypePlural, resourceTypeHumanReadablePlural }) => ({
                  label: resourceTypeHumanReadablePlural,
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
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
              label: 'Actions',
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
              label: 'ADD SUBNET',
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/add[/]?$',
      data: ({ data, networkId, networkName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets+/add[/]?$',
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
      data: ({ networkId, data, networkName, subnetName, subnetId }) => ({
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
          submenuButtons: [
            {
              label: 'ACTIONS',
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'actions'
                )
              ),
            },
            {
              label: 'SETTINGS',
              color: getColor('gray30'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'run-pipeline'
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
                  label: 'Remove',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'remove'
                    )
                  ),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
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
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines'
                ),
              },
              list: [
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
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines[/]?$',
      data: ({ networkId, data, networkName, subnetId, subnetName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines[/]?$',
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
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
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
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines'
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
        'projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        networkId,
        networkName,
        pipeline,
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'run-pipeline'
                ),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
                      networkId,
                      'subnets',
                      subnetId,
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
                      networkId,
                      'subnets',
                      subnetId,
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
        pipeline,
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'run-pipeline'
                ),
                {
                  state: { pipeline: JSON.stringify(pipeline) },
                }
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
                  'pipelines'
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
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
                      'pipelines'
                    )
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
        '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources[/]?$',
      data: ({
        data,
        networkName,
        networkId,
        resourcesSubnetCanBeLinkedTo,
        subnetName,
        subnetId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources[/]?$',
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
            { label: 'Linked resources', list: [] },
          ],
          submenuButtons: [
            {
              label: 'LINK TO',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              disabled: resourcesSubnetCanBeLinkedTo.length === 0,
              tooltip:
                resourcesSubnetCanBeLinkedTo.length === 0
                  ? {
                      value: 'This resource does not support linking resources',
                    }
                  : undefined,
              list: resourcesSubnetCanBeLinkedTo.map(
                ({ resourceTypePlural, resourceTypeHumanReadablePlural }) => ({
                  label: resourceTypeHumanReadablePlural,
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkId,
                      'subnets',
                      subnetId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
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

export const useNetworkBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const networkId = urlParams.networkId || urlParams.resourceId
  const pipelineId =
    urlParams.pipelineId ||
    urlParams.childSubResourceId ||
    urlParams.subResourceId
  const subnetId = getSubnetIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: network } = useNetwork(int(networkId), breadcrumbFetchOptions)
  const { data: subnet } = useSubnet(int(subnetId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: staticNetworkData } = useStaticResourceType('network')
  const { data: staticSubnetData } = useStaticResourceType('subnet')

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
        environment,
        network: network,
        userPermissions: environment?.current_user_permissions ?? [],
        networkId: networkId ? String(networkId) : '',
        networkName: network?.name ?? 'Network',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        resourcesNetworkCanBeLinkedTo:
          staticNetworkData?.can_be_parent_of
            .concat(staticNetworkData.can_be_child_of)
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
        resourcesSubnetCanBeLinkedTo:
          staticSubnetData?.can_be_parent_of
            .concat(staticSubnetData.can_be_child_of)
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
        subnet: subnet,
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

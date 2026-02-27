import path from 'path'
import type { NavigateFn } from '@tanstack/react-router'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

import type { BreadcrumbGenerator } from '.'
import {
  getCrumbConfigurationOption,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  navigationModuleOptions,
} from '.'

const buildNetworksBreadcrumbs = (
  sharedBreadcrumbs: ReturnType<
    Parameters<
      BreadcrumbGenerator['generate']
    >[0]['staticData']['sharedBreadcrumbs']['concat']
  >,
  navigateBasePath: string,
  projectId: string,
  environmentId: string,
  navigate: NavigateFn
) => [
  ...sharedBreadcrumbs,
  {
    label: 'Networks',
    badge: {
      icon: true as const,
      name: 'network' as const,
      backgroundColor: getColor('cyan.300'),
      size: 20,
    },
    onClick: () => navigate({ to: navigateBasePath }),
    list: navigationModuleOptions(projectId, environmentId, navigate),
  },
]

const getNetworkDropdownOptions = (
  navigateBasePath: string,
  navigate: NavigateFn
) => [
  {
    label: 'All networks',
    onClick: () => navigate({ to: navigateBasePath }),
  },
  {
    label: 'Add network',
    onClick: () => navigate({ to: path.join(navigateBasePath, 'add') }),
  },
]

const getSubnetDropdownOptions = (
  navigateBasePath: string,
  networkId: string,
  navigate: NavigateFn
) => [
  {
    label: 'All subnets',
    onClick: () =>
      navigate({ to: path.join(navigateBasePath, networkId, '#subnets') }),
  },
  {
    label: 'Add subnet',
    onClick: () =>
      navigate({
        to: path.join(navigateBasePath, networkId, 'subnets', 'add'),
      }),
  },
]

const getPipelineDropdownOptions = (
  navigateBasePath: string,
  networkId: string,
  subnetId: string,
  navigate: NavigateFn
) => [
  {
    label: 'All Pipelines',
    onClick: () =>
      navigate({
        to: joinPaths([
          navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
          networkId as ':networkId',
          'subnets',
          subnetId as ':subnetId',
          '#pipelines',
        ]) as any,
      }),
  },
  {
    label: 'Add Pipeline',
    onClick: () =>
      navigate({
        to: path.join(
          navigateBasePath,
          networkId,
          'subnets',
          subnetId,
          'pipelines',
          'add'
        ),
      }),
  },
]

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/add[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: 'Subnets',
              list: [],
              link: {
                url: path.join(navigateBasePath, networkId, '#subnets'),
              },
            },
            {
              label: 'Add',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/actions[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: 'Subnets',
              list: [],
              link: {
                url: path.join(navigateBasePath, networkId, '#subnets'),
              },
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/actions[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/add[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
                  navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''
      const pipelineStepId = data.pathname?.match(/\/steps\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: settingNames.step,
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: () =>
                    navigate({
                      to: joinPaths([
                        navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
                        networkId as ':networkId',
                        'subnets',
                        subnetId as ':subnetId',
                        'pipelines',
                        pipelineId as ':pipelineId',
                        '#steps',
                      ]) as any,
                    }),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: () =>
                    navigate({
                      to: path.join(
                        navigateBasePath,
                        networkId,
                        'subnets',
                        subnetId,
                        'pipelines',
                        pipelineId,
                        'steps',
                        'add'
                      ),
                    }),
                },
              ],
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''
      const pipelineStepId = data.pathname?.match(/\/steps\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: settingNames.step,
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: () =>
                    navigate({
                      to: joinPaths([
                        navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
                        networkId as ':networkId',
                        'subnets',
                        subnetId as ':subnetId',
                        'pipelines',
                        pipelineId as ':pipelineId',
                        '#steps',
                      ]) as any,
                    }),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: () =>
                    navigate({
                      to: path.join(
                        navigateBasePath,
                        networkId,
                        'subnets',
                        subnetId,
                        'pipelines',
                        pipelineId,
                        'steps',
                        'add'
                      ),
                    }),
                },
              ],
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
                  navigateBasePath,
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''
      const pipelineId = data.pathname?.match(/\/pipelines\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: settingNames.step,
              list: [],
            },
          ],
          submenu: {
            deploy: false,
            edit: false,
            remove: true,
          },
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/pipelines/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
                  networkId,
                  'subnets',
                  subnetId
                ),
              },
            },
            {
              label: settingNames.pipeline,
              list: getPipelineDropdownOptions(
                navigateBasePath,
                networkId,
                subnetId,
                navigate
              ),
            },
          ],
          submenu: {
            deploy: false,
            actions: false,
            edit: true,
            remove: true,
          },
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
                  navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
                  navigateBasePath as '/projects/:projectId/environments/:environmentId/networks',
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
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
            },
          ],
          submenu: {
            deploy: false,
            actions: true,
            edit: false,
            remove: true,
          },
        },
      }
    },
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/networks/[0-9]+/subnets/[0-9]+/[a-z-]+[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      settingNames,
      resourceOperation,
      navigate,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('networks')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/networks`
      const networkId = data.pathname?.match(/\/networks\/(\d+)/)?.[1] ?? ''
      const subnetId = data.pathname?.match(/\/subnets\/(\d+)/)?.[1] ?? ''

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: buildNetworksBreadcrumbs(
            data.sharedBreadcrumbs,
            navigateBasePath,
            projectId,
            environmentId,
            navigate
          ),
          subcrumbs: [
            {
              label: settingNames.network,
              list: getNetworkDropdownOptions(navigateBasePath, navigate),
              link: {
                url: path.join(navigateBasePath, networkId),
              },
            },
            {
              label: settingNames.subnet,
              list: getSubnetDropdownOptions(
                navigateBasePath,
                networkId,
                navigate
              ),
              link: {
                url: path.join(
                  navigateBasePath,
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
      }
    },
  },
] as const

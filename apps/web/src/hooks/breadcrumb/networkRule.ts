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
import useNetworkRule from 'src/services/hooks/networkRule'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines[/]?$',
  'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+[/]?$',
  'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  'projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbNetworks: CrumbProps[]
}

const handleAllowEdit = (
  networkRule: SdkModels.NetworkRule | undefined,
  userPermissions: string[]
) => {
  if (!userPermissions.includes('network-rule:update'))
    return {
      allowEdit: false,
      allowEditTooltip: 'Only users with required permissions can manage.',
    }

  if (networkRule?.auto_generated)
    return {
      allowEdit: false,
      allowEditTooltip:
        'This resource was created automatically and cannot be edited.',
    }

  return {
    allowEdit: true,
    allowEditTooltip: undefined,
  }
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
  networkRule: SdkModels.NetworkRule | undefined
  environment: SdkModels.Environment | undefined
  userPermissions: string[]
  networkRuleId: string
  networkRuleName: string
  resourcesCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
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
    'network-rules'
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
      data: ({
        networkRuleId,
        data,
        networkRuleName,
        userPermissions,
        pipeline,
        networkRule,
      }) => ({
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
          submenuButtons: [
            {
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkRuleId, 'actions')
              ),
            },
            {
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkRuleId, 'run-pipeline'),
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
                  onClick: handleAllowEdit(networkRule, userPermissions)
                    .allowEdit
                    ? navigateTo(
                        path.join(data.navigateBasePath, networkRuleId, 'edit')
                      )
                    : undefined,
                  tooltip: handleAllowEdit(networkRule, userPermissions)
                    .allowEditTooltip,
                  disabled: !handleAllowEdit(networkRule, userPermissions)
                    .allowEdit,
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('network-rule:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          networkRuleId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('network-rule:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('network-rule:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      networkRuleId,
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
              label: 'Actions',
              borderColor: getColor('tailwind.orange.500'),
              color: getColor('tailwind.orange.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD NETWORK RULE',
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
              label: 'ADD NETWORK RULE',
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
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
                  'pipelines'
                ),
              },
              list: [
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
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines[/]?$',
      data: ({ networkRuleId, data, networkRuleName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/pipelines[/]?$',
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
                  networkRuleId,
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
              label: 'All Pipelines',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkRuleId, 'run-pipeline')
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
        pipeline,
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, networkRuleId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
                      networkRuleId,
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
                      networkRuleId,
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
                    path.join(data.navigateBasePath, networkRuleId, 'pipelines')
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
      data: ({
        networkRuleId,
        data,
        networkRuleName,
        resourcesCanBeLinkedTo,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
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
                      networkRuleId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  networkRuleId,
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
  const networkRuleId = urlParams.networkRuleId || urlParams.resourceId
  const pipelineId = urlParams.pipelineId || urlParams.subResourceId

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
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: staticNetworkRuleData } = useStaticResourceType('network-rule')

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
        environment,
        networkRule,
        userPermissions: environment?.current_user_permissions ?? [],
        networkRuleId: networkRuleId ? String(networkRuleId) : '',
        networkRuleName: networkRule?.name ?? 'Network Rule',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        resourcesCanBeLinkedTo:
          staticNetworkRuleData?.can_be_parent_of
            .concat(staticNetworkRuleData.can_be_child_of)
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
    networkRule,
    networkRuleId,
    pipeline,
    pipelineId,
  ])
  return {}
}

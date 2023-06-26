import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useNetworkRule from 'src/services/hooks/networkRule'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbNetworks: CrumbProps[]
}

interface BreadcrumbList {
  regex: string
  data(
    networkRuleId: string | undefined,
    data: GetStaticDataType,
    networkRule: SdkModels.NetworkRule,
    environmentData: SdkModels.Environment
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number | undefined
): GetStaticDataType => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/network-rules`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const breadcrumbNetworks: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: `${project.name}`,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`/projects/${project.id}/environments/`),
      list: [],
    },
    {
      label: `${environment.name}`,
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },
    {
      label: 'Network rules',
      icon: {
        name: 'security',
        bgColor: getColor('networkRule'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(
        String(project?.id),
        String(environment?.id)
      ),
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
      data: (
        networkRuleId,
        data,
        networkRule,
        { current_user_permissions }
      ) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: networkRule?.name,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                },
              ]
            : [],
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
                  onClick: current_user_permissions?.includes(
                    'network-rule:update'
                  )
                    ? navigateTo(
                        `${data.navigateBasePath}/${networkRuleId}/edit/`
                      )
                    : undefined,
                  tooltip: current_user_permissions?.includes(
                    'network-rule:update'
                  )
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !current_user_permissions?.includes(
                    'network-rule:update'
                  ),
                },
                {
                  label: 'Remove',
                  onClick: current_user_permissions?.includes(
                    'network-rule:delete'
                  )
                    ? navigateTo(
                        `${data.navigateBasePath}/${networkRuleId}/remove`
                      )
                    : undefined,
                  tooltip: current_user_permissions?.includes(
                    'network-rule:delete'
                  )
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !current_user_permissions?.includes(
                    'network-rule:delete'
                  ),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${networkRuleId}/linked-resources/`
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
      data: (_networkRuleId, data) => ({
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
              borderColor: getColor('networkRule'),
              color: getColor('networkRule'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`${data.navigateBasePath}/actions`),
            },
            {
              label: 'ADD NETWORK RULE',
              backgroundColor: getColor('networkRule'),
              borderColor: getColor('networkRule'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/actions[/]?$',
      data: (_networkRuleId, data) => ({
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
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules[/]?$',
      data: (_networkRuleId, data) => ({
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
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add network rule',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD NETWORK RULE',
              backgroundColor: getColor('networkRule'),
              borderColor: getColor('networkRule'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
      data: (_networkRuleId, data, networkRule) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: networkRule?.name,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath),
                  },
                },
                { label: 'Edit', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link[/]?$',
      data: (_networkRuleId, data, networkRule) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRule.id)
                    ),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRule.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Link to a server', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
      data: (_networkRuleId, data, networkRule) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRule.id)
                    ),
                  },
                },
                { label: 'Linked resources', list: [] },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'LINK TO A SERVER',
              onClick: navigateTo(
                `${data.navigateBasePath}/${networkRule.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (_networkRuleId, data, networkRule) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRule.id)
                    ),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRule.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Unlink', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
      data: (networkRuleId, data, networkRule) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/network-rules/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbNetworks,
          subcrumbs: networkRule
            ? [
                {
                  label: networkRule?.name,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(networkRuleId)
                    ),
                  },
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/network-rules/add[/]?$',
      data: (_networkRule, data) => ({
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
  { projectId, environmentId, networkRuleId, collectionId, resourceId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const { data: networkRule } = useNetworkRule(
    int(networkRuleId || resourceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getNetworkRuleBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project, environmentData, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(
          networkRuleId || resourceId,
          genericData,
          networkRule,
          environmentData
        ),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environmentData,
    projectId,
    location,
    networkRule,
    networkRuleId,
  ])
  return {}
}

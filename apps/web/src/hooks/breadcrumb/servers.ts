import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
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
import { BreadcrumbStateType } from 'src/redux/breadcrumb/reducer'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/redefine-connection[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
  'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbServers: CrumbProps[]
}

interface BreadcrumbList {
  regex: string
  data(
    serverId: string | undefined,
    data: GetStaticData,
    server: SdkModels.Server,
    pipeline: SdkModels.Pipeline | undefined,
    serverActions: ReturnType<typeof useServer>['serverActions']
  ): Pick<BreadcrumbStateType, 'regex' | 'meta'>
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId

  const navigateBasePath = `/projects/${project?.id}/environments/${environment?.id}/servers`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const breadcrumbServers: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project?.id),
      },
      label: `${project?.name}`,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`/projects/${project?.id}/environments/`),
      list: [],
    },
    {
      label: `${environment?.name}`,
      onClick: navigateTo(
        `/projects/${project?.id}/environments/${environment?.id}/`
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },

    {
      label: 'Servers',
      icon: {
        name: 'server',
        bgColor: getColor('server'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(
        String(project?.id),
        String(environment?.id)
      ),
    },
  ]

  return { navigateBasePath, breadcrumbServers }
}

const getServersBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Server
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
      data: (serverId, data, server, pipeline, serverActions) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines'
                    )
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
                  onClick: () => serverActions.startServer(int(serverId)),
                },
                {
                  label: 'Stop',
                  onClick: () => serverActions.stopServer(int(serverId)),
                },
                {
                  label: 'Restart',
                  onClick: () => serverActions.restartServer(int(serverId)),
                },
                {
                  label: 'Status',
                  onClick: () => serverActions.getServerStatus(int(serverId)),
                },
              ],
            },
            {
              label: 'Redefine connection',
              typeAction: SubMenuButtonType.Link,
              disabled: !serverId,
              onClick: navigateTo(
                `${data.navigateBasePath}/${serverId}/redefine-connection/`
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
                    path.join(data.navigateBasePath, String(serverId), 'remove')
                  ),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${serverId}/linked-resources/`
                  ),
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
      data: (serverId, data, server) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: server
            ? [
                {
                  label: server.hostname,
                  list: [],
                  onClick: navigateTo(`${data.navigateBasePath}/${serverId}/`),
                },
                { label: 'Connect', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
      data: (serverId, data, server) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
                url: path.join(data.navigateBasePath, String(serverId)),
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
                  String(serverId),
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
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
      data: (serverId, data, server, pipeline) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
                url: path.join(data.navigateBasePath, String(serverId)),
              },
            },
            {
              label: pipeline?.name ?? 'Pipeline',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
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
                      String(serverId),
                      'pipelines',
                      String(pipeline?.id),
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
        'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: (serverId, data, server, pipeline) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
                url: path.join(data.navigateBasePath, String(serverId)),
              },
            },
            {
              label: pipeline?.name ?? 'Pipeline',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(serverId),
                  'pipelines',
                  String(pipeline?.id)
                ),
              },
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
          submenuButtons: [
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
                      String(serverId),
                      'pipelines',
                      String(pipeline?.id),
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
      data: (serverId, data, server) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
                url: path.join(data.navigateBasePath, String(serverId)),
              },
            },
            {
              label: 'Pipelines',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(serverId),
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(serverId),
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
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
      data: (serverId, data, server) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: server
            ? [
                {
                  label: `${server.hostname}`,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(server.id)),
                  },
                },
                { label: 'Linked resources', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/redefine-connection[/]?$',
      data: (serverId, data, server) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/redefine-connection[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: server
            ? [
                {
                  label: server?.hostname,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(server?.id)),
                  },
                },
                { label: 'Redefine connection', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
      data: (serverId, data) => ({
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
              borderColor: getColor('server'),
              color: getColor('server'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`${data.navigateBasePath}/actions/`),
            },
            {
              label: 'ADD SERVER',
              backgroundColor: getColor('server'),
              borderColor: getColor('server'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/actions[/]?$',
      data: (serverId, data) => ({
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
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
      data: (serverId, data) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
      data: (serverId, data, server) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbServers,
          subcrumbs: [
            {
              label: server?.hostname ?? 'Server',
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
                url: path.join(data.navigateBasePath, String(serverId)),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useServersBreadcrumb = (
  {
    projectId,
    environmentId,
    serverId,
    resourceId,
    pipelineId,
    subResourceId,
    collectionId,
  }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const { server, serverActions } = useServer(
    int(serverId || resourceId),
    breadcrumbFetchOptions
  )
  const { data: pipeline } = usePipeline(
    int(pipelineId || subResourceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getServersBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(project, environmentData, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(
          serverId || resourceId,
          genericData,
          server?.data,
          pipeline,
          serverActions
        ),
        path: location.pathname,
      })
    }
  }, [
    project,
    resourceId,
    profile?.id,
    pipeline,
    environmentData,
    projectId,
    location,
    server,
    serverId,
  ])
  return {}
}

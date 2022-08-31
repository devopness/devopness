import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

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
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { BreadcrumbStateType } from 'src/redux/breadcrumb/reducer'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import useServer from 'src/services/hooks/server'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/redefine-connection[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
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
    server: SdkModels.Server
  ): Pick<BreadcrumbStateType, 'regex' | 'meta'>
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number
): GetStaticData => {
  const isProjectOwner = project?.created_by_user?.id === profileId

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
      list: navigationModuleOptions(project?.id, environment?.id),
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
      data: (serverId, data, server) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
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
                },
              ]
            : [],
          submenuButtons: [
            {
              label: 'Redefine connection',
              typeAction: SubMenuButtonType.Link,
              disabled: !serverId,
              onClick: navigateTo(
                `${data.navigateBasePath}/${serverId}/redefine-connection/`
              ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${server?.id}/`
                  ),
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
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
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
              list: [
                {
                  label: 'All servers',
                  onClick: navigateTo(data.navigateBasePath),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add server',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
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
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useServersBreadcrumb = (
  { projectId, environmentId, serverId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )
  const { server } = useServer(parseInt(serverId || ''), breadcrumbFetchOptions)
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
      const genericData = getStaticData(
        project.data,
        environmentData,
        profile?.id
      )
      setBreadcrumb({
        ...currentOptions.data(serverId, genericData, server?.data),
        path: location.pathname,
      })
    }
  }, [
    project,
    profile?.id,
    environmentData,
    projectId,
    location,
    server,
    serverId,
  ])
  return {}
}

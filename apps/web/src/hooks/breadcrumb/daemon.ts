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
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbDaemons: CrumbProps[]
  isProjectOwner: boolean
}

interface BreadcrumbList {
  regex: string
  data(
    daemonId: string | undefined,
    data: GetStaticDataType,
    daemon: SdkModels.Daemon,
    userPermissions: string[] | undefined
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number | undefined
): GetStaticDataType => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/daemons`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const breadcrumbDaemons: CrumbProps[] = [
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
      list: [],
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
      ),
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },
    {
      label: 'Daemons',
      icon: {
        name: 'eye2Line',
        bgColor: getColor('daemon'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(
        String(project?.id),
        String(environment?.id)
      ),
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
      data: (daemonId, data, daemon, userPermissions) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: daemon.name,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                },
              ]
            : [],
          submenuButtons: daemonId
            ? [
                {
                  buttonType: ButtonType.OutlinedAuxiliary,
                  label: iconLoader('more', 16),
                  hideDropdownIcon: true,
                  tooltip: { value: 'More' },
                  typeAction: SubMenuButtonType.Dropdown,
                  list: [
                    {
                      label: 'Edit',
                      onClick: userPermissions?.includes('daemon:update')
                        ? navigateTo(
                            `${data.navigateBasePath}/${daemonId}/edit/`
                          )
                        : undefined,
                      tooltip: userPermissions?.includes('daemon:update')
                        ? undefined
                        : 'Only users with required permissions can manage.',
                      disabled: !userPermissions?.includes('daemon:update'),
                    },
                    {
                      label: 'Remove',
                      onClick: userPermissions?.includes('daemon:delete')
                        ? navigateTo(
                            `${data.navigateBasePath}/${daemonId}/remove/`
                          )
                        : undefined,
                      tooltip: userPermissions?.includes('daemon:delete')
                        ? undefined
                        : 'Only users with required permissions can manage.',
                      disabled: !userPermissions?.includes('daemon:delete'),
                      color: Colors.failed,
                    },
                    {
                      label: 'Linked resources',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${daemonId}/linked-resources/`
                      ),
                    },
                  ],
                },
              ]
            : [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
      data: (daemonId, data, daemon) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(daemonId)),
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link[/]?$',
      data: (daemonId, data, daemon) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(daemon.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(daemon.id),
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
      data: (daemonId, data, daemon) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(daemon.id)),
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
                `${data.navigateBasePath}/${daemon.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (daemonId, data, daemon) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(daemon.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(daemon.id),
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
      data: (daemonId, data, daemon) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: daemon
            ? [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(daemonId)),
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
      data: (daemonId, data) => ({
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
              label: 'Actions',
              borderColor: getColor('daemon'),
              color: getColor('daemon'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`../daemons/actions/`),
            },
            {
              label: 'ADD DAEMON',
              backgroundColor: getColor('daemon'),
              borderColor: getColor('daemon'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
      data: (daemonId, data) => ({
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
      data: (daemonId, data) => ({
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
  { projectId, environmentId, daemonId, resourceId, collectionId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const { data: daemon } = useDaemon(
    int(daemonId || resourceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getDaemonsBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project, environmentData, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(
          daemonId || resourceId,
          genericData,
          daemon,
          environmentData.current_user_permissions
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
    daemon,
    daemonId,
    resourceId,
  ])
  return {}
}

import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { BreadcrumbsStyleType } from '../breadcrumb'
import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo as untypedNavigateTo,
} from './'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import type { LocationStateProps } from 'src/pages/Environments/Summary'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const navigateTo = untypedNavigateTo<LocationStateProps>

const ROUTES = [
  '/projects/[0-9]+/environments[/]?$',
  '/projects/[0-9]+/environments/archived[/]?$',
  '/projects/[0-9]+/environments/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbEnvironments: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  submenuButtons: SubMenuButtonProps
}

interface dataProps {
  data: GetStaticData
  environmentId: string | undefined
  projectId: string | undefined
  project: SdkModels.Project
  environment: SdkModels.Environment | undefined
  teamId: string | undefined
  showOnlyArchivedEnvironments: boolean
}

interface BreadcrumbList {
  regex: string
  data(props: dataProps): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number | undefined,
  projectId?: string
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = path.join(
    '/',
    'projects',
    String(projectId),
    'environments'
  )
  const breadcrumbsStyle = {
    borderColor: '#FF8700',
    backgroundColor: '#FFF6F0',
  }

  const submenuButtons = {
    label: 'ADD ENVIRONMENT',
    backgroundColor: getColor('environment'),
    borderColor: getColor('environment'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(path.join(navigateBasePath, 'add')),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage team memberships',
  }
  const breadcrumbEnvironments: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(path.join('/', 'projects', String(projectId)))
        : navigateTo(navigateBasePath),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbEnvironments,
    breadcrumbsStyle,
    isProjectOwner,
    submenuButtons,
  }
}

const getEnvironmentBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/environments[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              label: 'Environments',
              onClick: () => {},
              list: [],
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'Active environments',
              list: data.isProjectOwner
                ? [
                    {
                      label: 'Active environments',
                      onClick: navigateTo(data.navigateBasePath, {
                        state: { show_archived_environments: false },
                      }),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Archived environments',
                      onClick: navigateTo(
                        path.join(data.navigateBasePath, 'archived'),
                        {
                          state: { show_archived_environments: true },
                        }
                      ),
                    },
                  ]
                : [],
            },
          ],
          submenuButtons: [data.submenuButtons],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/archived[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/archived[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              label: 'Environments',
              onClick: () => {},
              list: [],
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'Archived environments',
              list: data.isProjectOwner
                ? [
                    {
                      label: 'Active environments',
                      onClick: navigateTo(data.navigateBasePath, {
                        state: { show_archived_environments: false },
                      }),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Archived environments',
                      onClick: navigateTo(
                        path.join(data.navigateBasePath, 'archived'),
                        {
                          state: { show_archived_environments: true },
                        }
                      ),
                    },
                  ]
                : [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
      data: ({ data, environmentId, environment }) => ({
        regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, String(environmentId))
              ),
            },
          ],
          subcrumbs: [{ label: 'Environment resources', list: [] }],
          submenuButtons: [
            {
              label: 'TEAM MEMBERSHIPS',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  String(environmentId),
                  'team-memberships'
                )
              ),
            },
            {
              icon: 'more',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              list: [
                {
                  disabled: !data.isProjectOwner,
                  label: 'Edit',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          String(environmentId),
                          'edit'
                        )
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage',
                },
                {
                  label: 'Remove',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          String(environmentId),
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage',
                  disabled: !data.isProjectOwner,
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
      data: ({ data, environmentId, environment }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: [
            {
              label: environment?.name ?? 'Environment',
              list: [
                {
                  label: 'All environments',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add environment',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, String(environmentId)),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
      data: ({ data, environmentId, environment }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, String(environmentId))
              ),
            },
          ],
          subcrumbs: [
            {
              label: environment?.name ?? 'Environment',
              list: [
                {
                  label: 'All environments',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add environment',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, String(environmentId)),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
      data: ({ data, environmentId, environment }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, String(environmentId))
              ),
            },
            {
              label: 'Team memberships',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All team memberships',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD TEAM MEMBERSHIP',
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  String(environmentId),
                  'team-memberships',
                  'add'
                )
              ),
              disabled: !data.isProjectOwner,
              tooltip: data.isProjectOwner
                ? undefined
                : {
                    value:
                      'Only the owner of the project can manage team memberships',
                  },
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
      data: ({ data, environmentId, environment }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, String(environmentId))
              ),
            },
            {
              label: 'Team memberships',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All team memberships',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(environmentId),
                  'team-memberships'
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
        '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
      data: ({ data, environmentId, environment, teamId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, String(environmentId))
              ),
            },
            {
              label: 'Team memberships',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label:
                environment?.teams.find((team) => team.id === Number(teamId))
                  ?.name ?? 'All team membership',
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All team memberships',
                      onClick: navigateTo(
                        path.join(
                          data.navigateBasePath,
                          String(environmentId),
                          'team-memberships'
                        )
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add team membership',
                      onClick: navigateTo(
                        path.join(
                          data.navigateBasePath,
                          String(environmentId),
                          'team-memberships',
                          'add'
                        )
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                  ]
                : [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(environmentId),
                  'team-memberships'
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
  ]
}

export const useEnvironmentBreadcrumb = (
  { projectId, environmentId, teamId, collectionId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps<LocationStateProps>
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getEnvironmentBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(project, profile?.id, projectId)

      setBreadcrumb({
        ...currentOptions.data({
          data: genericData,
          environmentId,
          projectId,
          project,
          environment: environmentData,
          teamId,
          showOnlyArchivedEnvironments:
            !!location.state?.show_archived_environments,
        }),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environmentId,
    environmentData,
    projectId,
    location,
  ])
  return {}
}

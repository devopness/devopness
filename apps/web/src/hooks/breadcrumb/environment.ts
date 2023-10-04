import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { BreadcrumbsStyleType } from '../breadcrumb'
import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import { breadcrumbFetchOptions, getProfileBreadcrumb, navigateTo } from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import type { SubMenuButtonProps } from 'src/components/SubMenu'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments[/]?$',
  '/projects/[0-9]+/environments/archived[/]?$',
  '/projects/[0-9]+/environments/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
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
  project: SdkModels.Project
  environment: SdkModels.Environment | undefined
  environmentId: string
  environmentName: string
  projectId: string
  teamId: string
  showOnlyArchivedEnvironments: boolean
}

interface BreadcrumbList {
  regex: string
  data(props: dataProps): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number | undefined,
  projectId: string | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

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
                      onClick: navigateTo(data.navigateBasePath),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Archived environments',
                      onClick: navigateTo(
                        path.join(data.navigateBasePath, 'archived')
                      ),
                    },
                  ]
                : [],
            },
          ],
          submenuButtons: [
            data.submenuButtons,
          ],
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
                      onClick: navigateTo(data.navigateBasePath),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Archived environments',
                      onClick: navigateTo(
                        path.join(data.navigateBasePath, 'archived')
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
      data: ({ data, environmentId, environmentName, environment }) => ({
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
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
              ),
            },
          ],
          subcrumbs: [
            { label: 'Environment resources', list: [] },
          ],
          submenuButtons: [
            {
              label: 'TEAM MEMBERSHIPS',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  environmentId,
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
                        path.join(data.navigateBasePath, environmentId, 'edit')
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage',
                },
                {
                  label: environment?.is_archived ? 'Unarchive' : 'Archive',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          environmentId,
                          environment?.is_archived ? 'unarchive' : 'archive'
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
                url: path.join(data.navigateBasePath, environmentId),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
      data: ({ data, environmentId, environmentName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
              ),
            },
          ],
          subcrumbs: [
            {
              label: environmentName,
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
                url: path.join(data.navigateBasePath, environmentId),
              },
            },
            { label: 'Archive', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
      data: ({ data, environmentId, environmentName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
              ),
            },
          ],
          subcrumbs: [
            {
              label: environmentName,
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
                url: path.join(data.navigateBasePath, environmentId),
              },
            },
            { label: 'Unarchive', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
      data: ({ data, environmentId, environmentName }) => ({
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
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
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
                  environmentId,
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
      data: ({ data, environmentId, environmentName }) => ({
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
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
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
                  environmentId,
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
      data: ({
        data,
        environmentId,
        environmentName,
        environment,
        teamId,
      }) => ({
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
              label: environmentName,
              list: [],
              onClick: navigateTo(
                path.join(data.navigateBasePath, environmentId)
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
                          environmentId,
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
                          environmentId,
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
                  environmentId,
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
  { projectId, teamId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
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
          project,
          environment: environment,
          environmentId: String(environmentId),
          environmentName: environment?.name ?? 'Environment',
          projectId: String(projectId),
          teamId: String(teamId),
          showOnlyArchivedEnvironments: location.pathname.includes('archived'),
        }),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environmentId,
    environment,
    projectId,
    location,
  ])
  return {}
}

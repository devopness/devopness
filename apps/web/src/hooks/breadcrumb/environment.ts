import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { BreadcrumbsStyleType } from '../breadcrumb'
import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
} from './'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors, DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'

const ROUTES = [
  '/projects/[0-9]+/environments[/]?$',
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
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    environmentId: string | undefined,
    projectId: string | undefined,
    project: SdkModels.Project,
    environment: SdkModels.Environment | undefined,
    teamId: string | undefined
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number,
  projectId?: string
): GetStaticData => {
  const isProjectOwner = project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = `/projects/${projectId}/environments`
  const breadcrumbsStyle = {
    borderColor: '#FF8700',
    backgroundColor: '#FFF6F0',
  }
  const ownerActions = [
    {
      label: 'All environments',
      onClick: navigateTo(`${navigateBasePath}/`),
      active: true,
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add environment',
      onClick: navigateTo(`${navigateBasePath}/add/`),
    },
  ]

  const submenuButtons = {
    label: 'ADD ENVIRONMENT',
    backgroundColor: getColor('environment'),
    borderColor: getColor('environment'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(`${navigateBasePath}/add/`),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage environments',
  }
  const breadcrumbEnvironments: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${projectId}/`)
        : navigateTo(`${navigateBasePath}/`),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbEnvironments,
    breadcrumbsStyle,
    isProjectOwner,
    ownerActions,
    submenuButtons,
  }
}

const getEnvironmentBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/environments[/]?$',
      data: (data) => ({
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
              label: 'All environments',
              list: data.isProjectOwner ? data.ownerActions : [],
            },
          ],
          submenuButtons: [data.submenuButtons],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/add[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/environments/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
      data: (data, environmentId, projectId, project, environment) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
            },
          ],
          subcrumbs: [{ label: 'Environment resources', list: [] }],
          submenuButtons: [
            {
              label: 'TEAM MEMBERSHIPS',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${environmentId}/team-memberships/`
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
                        `${data.navigateBasePath}/${environmentId}/edit`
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
                        `${data.navigateBasePath}/${environmentId}/remove`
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
      data: (data, environmentId, _projectId, _project, environment) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: environment
            ? [
                {
                  label: environment.name,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/`
                  ),
                },
                { label: 'Edit', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
      data: (data, environmentId, _projectId, _project, environment) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: environment
            ? [
                {
                  label: environment.name,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/`
                  ),
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
      data: (data, environmentId, projectId, project, environment) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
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
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All team memberships',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${environmentId}/team-memberships/`
                      ),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add team membership',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${environmentId}/team-memberships/add/`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                  ]
                : [],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD TEAM MEMBERSHIP',
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${environmentId}/team-memberships/add/`
              ),
              disabled: !data.isProjectOwner,
              tooltip: {
                value: data.isProjectOwner
                  ? ''
                  : 'Only the owner of the project can manage environments',
              },
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
      data: (data, environmentId, projectId, project, environment) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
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
              onClick: navigateTo(
                `${data.navigateBasePath}/${environmentId}/team-memberships/`
              ),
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
      data: (data, environmentId, projectId, project, environment, teamId) => ({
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
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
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
                        `${data.navigateBasePath}/${environmentId}/team-memberships/`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add team membership',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${environmentId}/team-memberships/add/`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                  ]
                : [],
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
  { projectId, environmentId, teamId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    environmentId,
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
      const genericData = getStaticData(project.data, profile?.id, projectId)

      setBreadcrumb({
        ...currentOptions.data(
          genericData,
          environmentId,
          projectId,
          project,
          environmentData,
          teamId
        ),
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

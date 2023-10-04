import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { BreadcrumbsStyleType, Route } from '.'
import { breadcrumbFetchOptions, getProfileBreadcrumb, navigateTo } from '.'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import type { SubMenuButtonProps } from 'src/components/SubMenu'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/teams[/]?$',
  '/projects/[0-9]+/teams/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbTeams: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  submenuButtons: SubMenuButtonProps
}

interface BreadcrumbList {
  regex: string
  data(data: GetStaticData, team?: SdkModels.Team): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const navigateBasePath = `/projects/${project.id}/teams`
  const breadcrumbsStyle = {
    borderColor: getColor('teams'),
    backgroundColor: getColor('lightTeams'),
  }

  const submenuButtons = {
    label: 'ADD TEAM',
    backgroundColor: getColor('teams'),
    borderColor: getColor('teams'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(`${navigateBasePath}/add/`),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage teams',
  }
  const breadcrumbTeams: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`${navigateBasePath}/`),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbTeams,
    breadcrumbsStyle,
    isProjectOwner,
    submenuButtons,
  }
}

const getTeamsBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/teams[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/teams[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: 'Teams',
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All teams',
              list: [],
            },
          ],
          submenuButtons: [
            data.submenuButtons,
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/add[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/teams/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: 'Teams',
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All teams',
              list: [],
              link: { url: data.navigateBasePath },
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
      regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name || '',
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: team
            ? [
                {
                  label: team.name,
                  list: data.isProjectOwner
                    ? [
                        {
                          label: 'All members',
                          onClick: navigateTo(
                            `${data.navigateBasePath}/${team?.id}/members`
                          ),
                          activeColor: getColor('navigationActivePage'),
                        },
                        {
                          label: 'Add member',
                          onClick: navigateTo(
                            `${data.navigateBasePath}/${team?.id}/members/add`
                          ),
                        },
                      ]
                    : [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(team.id),
                      'members'
                    ),
                  },
                },
                {
                  label: 'Edit',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: team
            ? [
                ...data.breadcrumbTeams,
                {
                  label: team.name,
                  onClick: () => {},
                  list: [],
                  icon: {
                    name: 'mdGroup',
                    bgColor: getColor('teams'),
                  },
                },
              ]
            : [],
          subcrumbs: team
            ? [
                {
                  label: team.name,
                  list: data.isProjectOwner
                    ? [
                        {
                          label: 'All members',
                          onClick: navigateTo(
                            `${data.navigateBasePath}/${team?.id}/members`
                          ),
                          activeColor: getColor('navigationActivePage'),
                        },
                        {
                          label: 'Add member',
                          onClick: navigateTo(
                            `${data.navigateBasePath}/${team?.id}/members/add`
                          ),
                        },
                      ]
                    : [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(team?.id),
                      'members'
                    ),
                  },
                },
                {
                  label: 'Remove',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: team
            ? [
                ...data.breadcrumbTeams,
                {
                  label: team.name,
                  onClick: () => {},
                  list: [],
                  icon: {
                    name: 'mdGroup',
                    bgColor: getColor('teams'),
                  },
                },
              ]
            : [],
          subcrumbs: [
            {
              label: 'All members',
              list: [],
            },
          ],
          submenuButtons: [
            {
              color: getColor('primary'),
              label: 'INVITATIONS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/invitations`
              ),
            },
            {
              color: getColor('white'),
              label: 'ADD MEMBER',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/add`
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
                  onClick: data.isProjectOwner
                    ? navigateTo(`${data.navigateBasePath}/${team?.id}/edit`)
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !data.isProjectOwner,
                },
                {
                  label: 'Remove',
                  onClick: data.isProjectOwner
                    ? navigateTo(`${data.navigateBasePath}/${team?.id}/remove`)
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only users with required permissions can manage.',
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
      regex: '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: team
            ? [
                ...data.breadcrumbTeams,
                {
                  label: team.name,
                  onClick: () => {},
                  list: [],
                  icon: {
                    name: 'mdGroup',
                    bgColor: getColor('teams'),
                  },
                },
              ]
            : [],
          subcrumbs: [
            {
              label: 'All members',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(team?.id),
                  'members'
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
      regex: '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: team
            ? [
                ...data.breadcrumbTeams,
                {
                  label: team.name,
                  onClick: () => {},
                  list: [],
                  icon: {
                    name: 'mdGroup',
                    bgColor: getColor('teams'),
                  },
                },
              ]
            : [],
          subcrumbs: [
            {
              label: 'All members',
              list: [],
              link: { url: `${data.navigateBasePath}/${team?.id}/members` },
            },
            {
              label: 'Invitations',
              list: [],
            },
          ],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD MEMBER',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/add`
              ),
            },
          ],
        },
      }),
    },
  ]
}

export const useTeamBreadcrumb = (
  { projectId, teamId, collectionId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: team } = useTeam(
    int(teamId || collectionId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (project && isCurrentRoute) {
      const routeOptions = getTeamsBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project, profile?.id)

      setBreadcrumb({
        ...currentOptions.data(genericData, team?.data),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    projectId,
    location.pathname,
    team,
    teamId,
  ])

  return {}
}

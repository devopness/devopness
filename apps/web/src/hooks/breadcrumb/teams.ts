import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'
import path from 'path'

import type { BreadcrumbsStyleType, Route } from '.'
import { breadcrumbFetchOptions, getProfileBreadcrumb, navigateTo } from '.'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import type { SubMenuButtonProps } from 'src/components/SubMenu'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { resourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import int from 'src/utils/int'

const teamPaths = {
  projects: '/projects',
  teams: '/teams',
  members: '/members',
  membersAdd: path.join('/invitations', '/add'),
  teamInvitations: path.join('/invitations'),
  edit: '/edit',
  remove: '/remove',
  add: '/add',
}

enum TeamBreadcrumbLabels {
  AllTeams = 'All teams',
  AddTeam = 'Add team',
  AllMembers = 'All members',
  InviteMember = 'Invite member',
  Add = 'Add',
  Edit = 'Edit',
  Invitations = 'Invitations',
  Remove = 'Remove',
  Members = 'Members',
  Member = 'Member',
}

const ROUTES = [
  '/projects/[0-9]+/teams[/]?$',
  '/projects/[0-9]+/teams/[0-9]+[/]?$',
  '/projects/[0-9]+/teams/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/invitations[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/invitations/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbTeams: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  submenuButtons: SubMenuButtonProps
}
type DataProps = {
  data: GetStaticData
  projectId: string
  projectName: string
  teamMemberName: string
  team?: SdkModels.Team
  teamName: string
  teamId: string
  teamMemberId: string
}
interface BreadcrumbList {
  regex: string
  data(props: DataProps): Route
}

type GetStaticDataParams = {
  project: SdkModels.Project
  projectId: string
  profileId: string
  team: SdkModels.Team
  teamName: string
  teamId: string
}
const getStaticData = ({
  profileId,
  project,
  projectId,
  teamName,
  teamId,
}: GetStaticDataParams): GetStaticData => {
  const isProjectOwner =
    !!profileId && String(project.created_by_user?.id) === profileId
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const navigateBasePath = path.join(
    teamPaths.projects,
    String(project.id),
    teamPaths.teams
  )
  const breadcrumbsStyle = {
    borderColor: getColor('tailwind.fuchsia.600'),
    backgroundColor: getColor('lightTeams'),
  }

  const submenuButtons = {
    label: 'ADD TEAM',
    backgroundColor: getColor('tailwind.fuchsia.600'),
    borderColor: getColor('tailwind.fuchsia.600'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(path.join(navigateBasePath, teamPaths.add)),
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
        ? navigateTo(path.join(teamPaths.projects, projectId))
        : navigateTo(navigateBasePath),
      list: [],
    },
    {
      label: teamName,
      onClick: navigateTo(path.join(navigateBasePath, teamId)),
      list: [],
      icon: {
        name: 'mdGroup',
        bgColor: getColor('tailwind.fuchsia.600'),
      },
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

const getTeamsBreadcrumb = (): BreadcrumbList[] => [
  {
    regex: '/projects/[0-9]+/teams[/]?$',
    data: ({ data }) => ({
      regex: '/projects/[0-9]+/teams[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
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
    regex: '/projects/[0-9]+/teams/[0-9]+[/]?$',
    data: ({ data, teamName, teamId }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: [
              {
                label: TeamBreadcrumbLabels.AllTeams,
                onClick: navigateTo(data.navigateBasePath),
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                onClick: navigateTo(
                  path.join(data.navigateBasePath, teamPaths.add)
                ),
              },
            ],
          },
        ],
        submenu: {
          settings: false,
          edit: true,
          remove: true,
        },
        submenuButtons: [
          {
            color: getColor('tailwind.purple.500'),
            label: TeamBreadcrumbLabels.Invitations.toLowerCase(),
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Link,
            borderColor: getColor('tailwind.purple.500'),
            onClick: navigateTo(
              path.join(
                data.navigateBasePath,
                teamId,
                teamPaths.teamInvitations
              )
            ),
          },
          {
            color: getColor('tailwind.white'),
            label: TeamBreadcrumbLabels.Members,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Link,
            backgroundColor: getColor('tailwind.purple.500'),
            borderColor: getColor('tailwind.purple.500'),
            onClick: navigateTo(
              path.join(data.navigateBasePath, teamId, teamPaths.members)
            ),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations[/]?$',
    data: ({ data, teamId, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/invitations[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
          },
        ],
        submenuButtons: [
          {
            color: getColor('tailwind.white'),
            label: TeamBreadcrumbLabels.InviteMember,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Link,
            backgroundColor: getColor('tailwind.purple.500'),
            borderColor: getColor('tailwind.purple.500'),
            onClick: navigateTo(
              path.join(data.navigateBasePath, teamId, teamPaths.membersAdd)
            ),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations/add[/]?$',
    data: ({ data, teamId, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/invitations/add[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
            link: {
              url: path.join(
                data.navigateBasePath,
                teamId,
                teamPaths.teamInvitations
              ),
            },
          },
          {
            label: TeamBreadcrumbLabels.Add,
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/add[/]?$',
    data: ({ data }) => ({
      regex: '/projects/[0-9]+/teams/add[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
            list: [],
            link: { url: data.navigateBasePath },
          },
          {
            label: TeamBreadcrumbLabels.Add,
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
    data: ({ data, teamId, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: TeamBreadcrumbLabels.Edit,
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
    data: ({ data, teamName, teamId }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: TeamBreadcrumbLabels.Remove,
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
    data: ({ data, teamId, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: TeamBreadcrumbLabels.Members,
            list: [],
          },
        ],
        submenuButtons: [
          {
            color: getColor('tailwind.white'),
            label: TeamBreadcrumbLabels.InviteMember,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Link,
            backgroundColor: getColor('tailwind.purple.500'),
            borderColor: getColor('tailwind.purple.500'),
            onClick: navigateTo(
              path.join(data.navigateBasePath, teamId, teamPaths.membersAdd)
            ),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
    data: ({ data, teamId, teamMemberName, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: teamMemberName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllMembers,
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        teamId,
                        teamPaths.members
                      )
                    ),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        teamId,
                        teamPaths.membersAdd
                      )
                    ),
                  },
                ]
              : [],
          },
        ],
        submenu: {
          settings: false,
          edit: false,
          remove: true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
    data: ({ data, teamMemberName, teamId, teamMemberId, teamName }) => ({
      regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.breadcrumbTeams,
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, teamPaths.add)
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(data.navigateBasePath, teamId),
            },
          },
          {
            label: teamMemberName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllMembers,
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        teamId,
                        teamPaths.members
                      )
                    ),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        teamId,
                        teamPaths.membersAdd
                      )
                    ),
                  },
                ]
              : [],
            link: {
              url: path.join(
                data.navigateBasePath,
                teamId,
                teamPaths.members,
                teamMemberId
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

const handleNullableId = (id: number | string | undefined) =>
  id ? String(id) : ''
const handleNullableResourceName = (
  name: string | undefined,
  resource: (typeof resourceTypePluralToHumanReadable)[keyof typeof resourceTypePluralToHumanReadable]
) => name || capitalize(resource)

export const useTeamBreadcrumb = (
  { ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const projectId = urlParams.projectId
  const teamId = urlParams.teamId || urlParams.collectionId
  const teamMemberId = urlParams.teamMemberId || urlParams.resourceId

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: team } = useTeam(int(teamId), breadcrumbFetchOptions)
  const { data: teamMember } = useTeamMember(
    int(teamId),
    int(teamMemberId),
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

      const genericData = getStaticData({
        project,
        projectId: handleNullableId(projectId),
        profileId: handleNullableId(profile?.id),
        team: team?.data,
        teamName: handleNullableResourceName(team?.data?.name, 'Team'),
        teamId: handleNullableId(teamId),
      })

      setBreadcrumb({
        ...currentOptions.data({
          data: genericData,
          team: team?.data,
          teamName: handleNullableResourceName(team?.data?.name, 'Team'),
          teamId: handleNullableId(teamId),
          projectId: handleNullableId(projectId),
          projectName: handleNullableResourceName(project?.name, 'Project'),
          teamMemberName: handleNullableResourceName(
            teamMember?.name,
            'Member'
          ),
          teamMemberId: handleNullableId(teamMemberId),
        }),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    projectId,
    location.pathname,
    team?.data,
    teamId,
    teamMember?.name,
    teamMemberId,
  ])

  return {}
}

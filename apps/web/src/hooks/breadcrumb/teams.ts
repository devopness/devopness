import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

enum TeamBreadcrumbLabels {
  AllTeams = 'All teams',
  AddTeam = 'Add team',
  AllMembers = 'All members',
  InviteMember = 'Invite member',
  Add = 'Add',
  Edit = 'Edit',
  Link = 'Link',
  Unlink = 'Unlink',
  Invitations = 'Invitations',
  Environments = 'Environments',
  Remove = 'Remove',
  Members = 'Members',
  Member = 'Member',
}

const icon = {
  name: resourceTypeToIcon.team,
  bgColor: getColor(resourceTypeToColor.team),
}

/**
 * Extracts the team ID from the current URL pathname.
 *
 * Used in nested team breadcrumb generators where `resourceId` from
 * `BreadcrumbGenerateProps` refers to a child resource (member, invitation, etc.)
 * rather than the team itself.
 */
function getTeamIdFromUrl(): string {
  return location.pathname.match(/\/teams\/(\d+)/)?.[1] ?? ''
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/teams[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
            list: [],
          },
        ],
        submenu: {
          add: true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      projectId,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/teams`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            list: [
              {
                label: TeamBreadcrumbLabels.AllTeams,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/teams`,
                  }),
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/teams/add`,
                  }),
              },
            ],
          },
        ],
        submenu: {
          edit: true,
          remove: true,
        },
      },
    }),
  },

  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations/[0-9a-f-]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Invitations,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}#invitations`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Remove,
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations/add[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Invitations,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}#invitations`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Add,
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/environments/link[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Environments,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}#environments`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Link,
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/environments/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Environments,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}#environments`,
                }),
            },
            {
              label: TeamBreadcrumbLabels.Unlink,
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '/projects/[0-9]+/teams/add[/]?$',
    generate: ({ staticData: data, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/projects/${projectId}/teams` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
            list: [],
            onClick: () => navigate({ to: `/projects/${projectId}/teams` }),
          },
          {
            label: TeamBreadcrumbLabels.Add,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      projectId,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/teams`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/teams`,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/teams/add`,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/teams/${teamId}`,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Edit,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      projectId,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/teams`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllTeams,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/teams`,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/teams/add`,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/teams/${teamId}`,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Remove,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      settingNames,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: settingNames['member'],
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllMembers,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/${teamId}#members`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.InviteMember,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/${teamId}/invitations/add`,
                        }),
                    },
                  ]
                : [],
            },
          ],
          submenu: {
            edit: false,
            remove: true,
          },
        },
      }
    },
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: memberId,
      settingNames,
      projectId,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllTeams,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.AddTeam,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}`,
                }),
            },
            {
              label: settingNames['member'],
              list: data.isProjectOwner
                ? [
                    {
                      label: TeamBreadcrumbLabels.AllMembers,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/${teamId}#members`,
                        }),
                      activeColor: getColor('purple.400'),
                    },
                    {
                      label: TeamBreadcrumbLabels.InviteMember,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/teams/${teamId}/invitations/add`,
                        }),
                    },
                  ]
                : [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/teams/${teamId}/members/${memberId}`,
                }),
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
        },
      }
    },
  },
] as const

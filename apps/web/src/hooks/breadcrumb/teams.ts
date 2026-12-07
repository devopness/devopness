import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'
import getIconBadge from './utils/getIconBadge'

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
    regex: '^/@[a-zA-Z0-9-]+/teams[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      urlSlug,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/@${urlSlug}/teams`,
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
                url: `/@${urlSlug}/teams`,
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                url: `/@${urlSlug}/teams/add`,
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/invitations/[0-9a-f-]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: TeamBreadcrumbLabels.Invitations,
              list: [],
              link: {
                url: `/@${urlSlug}/teams/${teamId}#invitations`,
              },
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/invitations/add[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: TeamBreadcrumbLabels.Invitations,
              link: {
                url: `/@${urlSlug}/teams/${teamId}#invitations`,
              },
              list: [],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/environments/link[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: TeamBreadcrumbLabels.Environments,
              link: {
                url: `/@${urlSlug}/teams/${teamId}#environments`,
              },
              list: [],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/environments/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: TeamBreadcrumbLabels.Environments,
              link: {
                url: `/@${urlSlug}/teams/${teamId}#environments`,
              },
              list: [],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/add[/]?$',
    generate: ({ staticData: data, navigate, urlSlug }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/teams` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
            link: {
              url: `/@${urlSlug}/teams`,
            },
            list: [],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      urlSlug,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/@${urlSlug}/teams`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            link: {
              url: `/@${urlSlug}/teams/${teamId}`,
            },
            list: [
              {
                label: TeamBreadcrumbLabels.AllTeams,
                url: `/@${urlSlug}/teams`,
                activeColor: getColor('purple.400'),
              },
              {
                label: TeamBreadcrumbLabels.Add,
                url: `/@${urlSlug}/teams/add`,
              },
            ],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: teamId,
      urlSlug,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: resourceTypePluralToHumanReadablePlural['teams'],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () =>
              navigate({
                to: `/@${urlSlug}/teams`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            link: {
              url: `/@${urlSlug}/teams/${teamId}`,
            },
            list: [
              {
                label: TeamBreadcrumbLabels.AllTeams,
                url: `/@${urlSlug}/teams`,
                activeColor: getColor('purple.400'),
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                url: `/@${urlSlug}/teams/add`,
              },
            ],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/members/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      settingNames,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: settingNames['member'],
              list: [
                {
                  label: TeamBreadcrumbLabels.AllMembers,
                  url: `/@${urlSlug}/teams/${teamId}#members`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.InviteMember,
                  url: `/@${urlSlug}/teams/${teamId}/invitations/add`,
                },
              ],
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
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      resourceId: memberId,
      settingNames,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: resourceTypePluralToHumanReadablePlural['teams'],
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () =>
                navigate({
                  to: `/@${urlSlug}/teams`,
                }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: teamName,
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllTeams,
                  url: `/@${urlSlug}/teams`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.AddTeam,
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: settingNames['member'],
              link: {
                url: `/@${urlSlug}/teams/${teamId}/members/${memberId}`,
              },
              list: [
                {
                  label: TeamBreadcrumbLabels.AllMembers,
                  url: `/@${urlSlug}/teams/${teamId}#members`,
                  activeColor: getColor('purple.400'),
                },
                {
                  label: TeamBreadcrumbLabels.InviteMember,
                  url: `/@${urlSlug}/teams/${teamId}/invitations/add`,
                },
              ],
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
  {
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/projects/link[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Teams',
              list: [],
              badge: getIconBadge('team'),
              onClick: () => navigate({ to: `/@${urlSlug}/teams` }),
            },
          ],
          subcrumbs: [
            {
              label: teamName || 'Team',
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: 'All teams',
                  url: `/@${urlSlug}/teams`,
                },
                {
                  label: 'Add team',
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: 'Projects',
              link: {
                url: `/@${urlSlug}/teams/${teamId}#projects`,
              },
              list: [],
            },
            {
              label: 'Link',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/teams/[0-9]+/projects/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      urlSlug,
      navigate,
    }) => {
      const teamId = getTeamIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Teams',
              list: [],
              badge: getIconBadge('team'),
              onClick: () => navigate({ to: `/@${urlSlug}/teams` }),
            },
          ],
          subcrumbs: [
            {
              label: teamName || 'Team',
              link: {
                url: `/@${urlSlug}/teams/${teamId}`,
              },
              list: [
                {
                  label: 'All teams',
                  url: `/@${urlSlug}/teams`,
                },
                {
                  label: 'Add team',
                  url: `/@${urlSlug}/teams/add`,
                },
              ],
            },
            {
              label: 'Projects',
              link: {
                url: `/@${urlSlug}/teams/${teamId}#projects`,
              },
              list: [],
            },
            {
              label: 'Unlink',
              list: [],
            },
          ],
        },
      }
    },
  },
] as const

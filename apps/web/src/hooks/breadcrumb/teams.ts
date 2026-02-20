import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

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
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId',
                  '../',
                ]) as any,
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
                    to: joinPaths([
                      location.pathname as '/projects/:projectId/teams/:teamId',
                      '../',
                    ]) as any,
                  }),
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                onClick: () =>
                  navigate({
                    to: joinPaths([
                      location.pathname as '/projects/:projectId/teams/:teamId',
                      '../',
                      'add',
                    ]) as any,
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
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                  '../../../../',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                          '../../../../',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                          '../../../../',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                  '../../../',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                  '../../../',
                  '#invitations',
                ]) as any,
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
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations/add[/]?$',
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                  '../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                          '../../..',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                          '../../..',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                  '../..',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                  '../../',
                  '#invitations',
                ]) as any,
              }),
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
    regex: '/projects/[0-9]+/teams/[0-9]+/environments/link[/]?$',
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/link',
                  '../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/environments/link',
                          '../../..',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/environments/link',
                          '../../..',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/link',
                  '../..',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Environments,
            list: [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/link',
                  '../../',
                  '#environments',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Link,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/environments/[0-9]+/unlink[/]?$',
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/:environmentId/unlink',
                  '../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/environments/:environmentId/unlink',
                          '../../../../',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/environments/:environmentId/unlink',
                          '../../../../',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/:environmentId/unlink',
                  '../..',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Environments,
            list: [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/environments/:environmentId/unlink',
                  '../../../',
                  '#environments',
                ]) as any,
              }),
          },
          {
            label: TeamBreadcrumbLabels.Unlink,
            list: [],
          },
        ],
      },
    }),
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
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/edit',
                  '../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/edit',
                          '../..',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/edit',
                          '../..',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/edit',
                  '../',
                ]) as any,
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
    generate: ({ staticData: data, resourceName: teamName, navigate }) => ({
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/remove',
                  '../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/remove',
                          '../../',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/remove',
                          '../',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/remove',
                  '../',
                ]) as any,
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                  '../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                          '../../../',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                          '../../../',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                  '../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                          '../../',
                          '#members',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                          '../..',
                          'invitations',
                          'add',
                        ]) as any,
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
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: teamName,
      settingNames,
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
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                  '../../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                          '../../../../',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                          '../../../../',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                  '../../..',
                ]) as any,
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
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                          '../../..',
                          '#members',
                        ]) as any,
                      }),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: () =>
                      navigate({
                        to: joinPaths([
                          location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                          '../../..',
                          'invitations',
                          'add',
                        ]) as any,
                      }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({
                to: joinPaths([
                  location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                  '../',
                ]) as any,
              }),
          },
          {
            label: 'Remove',
            list: [],
          },
        ],
      },
    }),
  },
] as const

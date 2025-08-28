import type { BreadcrumbGenerator } from '.'
import { navigateTo } from '.'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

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
            onClick: navigateTo(''),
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
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName,
            list: [
              {
                label: TeamBreadcrumbLabels.AllTeams,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/teams/:teamId',
                    '../',
                  ])
                ),
              },
              {
                label: TeamBreadcrumbLabels.AddTeam,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/teams/:teamId',
                    '../',
                    'add',
                  ])
                ),
              },
            ],
          },
        ],
        submenu: {
          edit: true,
          remove: true,
        },
        submenuButtons: [
          {
            color: getColor('purple.800'),
            label: TeamBreadcrumbLabels.Invitations.toLowerCase(),
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.NavigationLink,
            borderColor: getColor('purple.800'),
            url: joinPaths([
              location.pathname as '/projects/:projectId/teams/:teamId',
              'invitations',
            ]),
          },
          {
            color: getColor('white'),
            label: TeamBreadcrumbLabels.Members,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.NavigationLink,
            backgroundColor: getColor('purple.800'),
            borderColor: getColor('purple.800'),
            url: joinPaths([
              location.pathname as '/projects/:projectId/teams/:teamId',
              'members',
            ]),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations[/]?$',
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations',
                        '../..',
                      ])
                    ),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations',
                        '../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations',
                '../',
              ]),
            },
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
          },
        ],
        submenuButtons: [
          {
            color: getColor('white'),
            label: TeamBreadcrumbLabels.InviteMember,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.NavigationLink,
            backgroundColor: getColor('purple.800'),
            borderColor: getColor('purple.800'),
            url: joinPaths([
              location.pathname as '/projects/:projectId/teams/:teamId/invitations',
              'add',
            ]),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/invitations/[0-9a-f-]+/remove[/]?$',
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                '../../../../',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                        '../../../../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                        '../../../../',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                '../../../',
              ]),
            },
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/:teamInvitationId/remove',
                '../../',
              ]),
            },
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
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                '../../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                        '../../..',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                        '../../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                '../..',
              ]),
            },
          },
          {
            label: TeamBreadcrumbLabels.Invitations,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/invitations/add',
                '../',
              ]),
            },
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
    regex: '/projects/[0-9]+/teams/add[/]?$',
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/add',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: TeamBreadcrumbLabels.AllTeams,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/add',
                '../',
              ]),
            },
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
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/edit',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/edit',
                        '../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/edit',
                        '../',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/edit',
                '../',
              ]),
            },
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
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/remove',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/remove',
                        '../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/remove',
                        '../',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/remove',
                '../',
              ]),
            },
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
    regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
    generate: ({ staticData: data, resourceName: teamName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members',
                        '../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members',
                        '../',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members',
                '../',
              ]),
            },
          },
          {
            label: TeamBreadcrumbLabels.Members,
            list: [],
          },
        ],
        submenuButtons: [
          {
            color: getColor('white'),
            label: TeamBreadcrumbLabels.InviteMember,
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.NavigationLink,
            backgroundColor: getColor('purple.800'),
            borderColor: getColor('purple.800'),
            url: joinPaths([
              location.pathname as '/projects/:projectId/teams/:teamId/members',
              '../',
              'invitations',
              'add',
            ]),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
    generate: ({ staticData: data, resourceName: teamName, settingNames }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                '../../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                        '../..',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId',
                        '../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                '../..',
              ]),
            },
          },
          {
            label: settingNames['member'],
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllMembers,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                        '../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId',
                        '../..',
                        'invitations',
                        'add',
                      ])
                    ),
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
    generate: ({ staticData: data, resourceName: teamName, settingNames }) => ({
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
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                '../../../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                        '../../..',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.AddTeam,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:teamMemberId/remove',
                        '../../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                '../../..',
              ]),
            },
          },
          {
            label: settingNames['member'],
            list: data.isProjectOwner
              ? [
                  {
                    label: TeamBreadcrumbLabels.AllMembers,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                        '../..',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: TeamBreadcrumbLabels.InviteMember,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                        '../../..',
                        'invitations',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/teams/:teamId/members/:memberId/remove',
                '../',
              ]),
            },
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

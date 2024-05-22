import { navigateTo } from './'
import type { BreadcrumbGenerator } from './'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/environments[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          data.sharedBreadcrumbs[0],
          {
            label: 'Environments',
            onClick: () => {},
            list: [],
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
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
                    onClick: navigateTo(
                      location.pathname as '/projects/:projectId/environments'
                    ),
                    activeColor: getColor('tailwind.purple.400'),
                  },
                  {
                    label: 'Archived environments',
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments',
                        'archived',
                      ])
                    ),
                  },
                ]
              : [],
          },
        ],
        submenu: { add: true },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/archived[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          data.sharedBreadcrumbs[0],
          {
            label: 'Environments',
            onClick: () => {},
            list: [],
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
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
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/archived',
                        '../',
                      ])
                    ),
                    activeColor: getColor('tailwind.purple.400'),
                  },
                  {
                    label: 'Archived environments',
                    onClick: navigateTo(
                      location.pathname as '/projects/:projectId/environments/archived'
                    ),
                  },
                ]
              : [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'All environments',
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/add',
                '../',
              ]),
            },
          },
          { label: 'Add', list: [] },
        ],
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+/actions[/]?$`,
    generate: ({ staticData: data, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/actions',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/actions',
                    '../',
                    'add',
                  ])
                ),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/actions',
                '../',
              ]),
            },
          },
          {
            label: 'Actions',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
    generate: ({ staticData: data, environment }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          { label: 'Environment resources', list: [] },
        ],
        submenu: {
          actions: true,
          settings: {
            archive: !environment?.is_archived,
            unarchive: !!environment?.is_archived,
          },
          edit: true,
          remove: false,
        },
        submenuButtons: [
          {
            label: 'team memberships',
            typeAction: SubMenuButtonType.Link,
            url: joinPaths([
              location.pathname as '/projects/:projectId/environments/:environmentId',
              'team-memberships',
            ]),
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, environment }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environment?.name ?? 'Environment',
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/edit',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/edit',
                    '../../',
                    'add',
                  ])
                ),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/edit',
                '../',
              ]),
            },
          },
          { label: 'Edit', list: [] },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
    generate: ({ staticData: data, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/archive',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/archive',
                    '../../',
                    'add',
                  ])
                ),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/archive',
                '../',
              ]),
            },
          },
          { label: 'Archive', list: [] },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
    generate: ({ staticData: data, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/unarchive',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/unarchive',
                    '../../',
                    'add',
                  ])
                ),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/unarchive',
                '../',
              ]),
            },
          },
          { label: 'Unarchive', list: [] },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
        submenu: { add: true },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/add',
                '../',
              ]),
            },
          },
          {
            label: 'Add',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
    generate: ({ staticData: data, environment, teamId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/:teamMembership/remove',
                        '../../',
                      ])
                    ),
                    activeColor: getColor('tailwind.purple.400'),
                  },
                  {
                    label: 'Add team membership',
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/:teamMembership/remove',
                        '../../',
                        'add',
                      ])
                    ),
                    activeColor: getColor('tailwind.purple.400'),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/:teamMembership/remove',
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

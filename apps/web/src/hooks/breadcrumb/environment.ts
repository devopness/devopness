import { navigateTo } from './'
import type { BreadcrumbGenerator } from './'
import { SubMenuButtonType } from 'src/components/SubMenu'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/environments[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Active ' + label.environments,
            list: data.isProjectOwner
              ? [
                  {
                    label: 'Active ' + label.environments,
                    onClick: navigateTo(
                      location.pathname as '/projects/:projectId/environments'
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: 'Archived ' + label.environments,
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
        submenu: {
          add: true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/archived[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Archived ' + label.environments,
            list: data.isProjectOwner
              ? [
                  {
                    label: 'Active ' + label.environments,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/archived',
                        '../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: 'Archived ' + label.environments,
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
            label: 'All ' + label.environments,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/add',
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
                label: 'All ' + label.environments,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/actions',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add ' + label.environment,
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
    generate: ({ staticData: data, isEnvironmentArchived }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: label.environment + ' resources',
            list: [],
          },
        ],
        submenu: {
          actions: true,
          settings: {
            archive: !isEnvironmentArchived,
            unarchive: isEnvironmentArchived,
          },
          edit: true,
          remove: false,
        },
        submenuButtons: [
          {
            label: label.teamMemberships.toLowerCase(),
            typeAction: SubMenuButtonType.NavigationLink,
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
    generate: ({ staticData: data, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All ' + label.environments,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/edit',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add ' + label.environment,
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
          {
            label: 'Edit',
            list: [],
          },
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
                label: 'All ' + label.environments,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/archive',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add ' + label.environment,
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
          {
            label: 'Archive',
            list: [],
          },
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
                label: 'All ' + label.environments,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/environments/:environmentId/unarchive',
                    '../../',
                  ])
                ),
              },
              {
                label: 'Add ' + label.environment,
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
          {
            label: 'Unarchive',
            list: [],
          },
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
            label: label.teamMemberships,
            icon: {
              name: resourceTypeToIcon['team'],
              bgColor: getColor(resourceTypeToColor['team']),
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All ' + label.teamMemberships,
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
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.teamMemberships,
            icon: {
              name: resourceTypeToIcon['team'],
              bgColor: getColor(resourceTypeToColor['team']),
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All ' + label.teamMemberships,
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
    generate: ({ staticData: data, resourceName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.teamMemberships,
            icon: {
              name: resourceTypeToIcon['team'],
              bgColor: getColor(resourceTypeToColor['team']),
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: resourceName,
            list: data.isProjectOwner
              ? [
                  {
                    label: 'All ' + label.teamMemberships,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/:teamMembership/remove',
                        '../../',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: 'Add ' + label.teamMembership,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/team-memberships/:teamMembership/remove',
                        '../../',
                        'add',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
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

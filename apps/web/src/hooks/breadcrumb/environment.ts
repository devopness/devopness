import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

import { navigateTo } from './'
import type { BreadcrumbGenerator } from './'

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
            label: '',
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
    regex: '/projects/[0-9]+/environments/[0-9]+/teams/link[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.teams,
            badge: {
              icon: true,
              name: resourceTypeToIcon['team'],
              backgroundColor: getColor(resourceTypeToColor['team']),
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All ' + label.teams,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/teams/link',
                '../../',
                '#teams',
              ]),
            },
          },
          {
            label: 'Link',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/teams/[0-9]+/unlink[/]?$',
    generate: ({ staticData: data, resourceName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.teams,
            badge: {
              icon: true,
              name: resourceTypeToIcon['team'],
              backgroundColor: getColor(resourceTypeToColor['team']),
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
                    label: 'All ' + label.teams,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/teams/:teamId/unlink',
                        '../../../',
                        '#teams',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                  {
                    label: 'Link ' + label.team,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:projectId/environments/:environmentId/teams/:teamId/unlink',
                        '../../',
                        'link',
                      ])
                    ),
                    activeColor: getColor('purple.400'),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/environments/:environmentId/teams/:teamId/unlink',
                '../../../',
                '#teams',
              ]),
            },
          },
          {
            label: 'Unlink',
            list: [],
          },
        ],
      },
    }),
  },
] as const

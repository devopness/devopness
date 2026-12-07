import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from './'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/environments[/]?$',
    generate: ({ staticData: data, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Active ' + label.environments,
            list: [
              {
                label: 'Active ' + label.environments,
                url: `/projects/${projectId}/environments`,
                activeColor: getColor('purple.400'),
              },
              {
                label: 'Archived ' + label.environments,
                url: `/projects/${projectId}/environments/archived`,
              },
            ],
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
    generate: ({ staticData: data, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Archived ' + label.environments,
            list: [
              {
                label: 'Active ' + label.environments,
                url: `/projects/${projectId}/environments`,
                activeColor: getColor('purple.400'),
              },
              {
                label: 'Archived ' + label.environments,
                url: `/projects/${projectId}/environments/archived`,
              },
            ],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/add[/]?$',
    generate: ({ staticData: data, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'All ' + label.environments,
            list: [],
            link: {
              url: `/projects/${projectId}/environments`,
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
    generate: ({
      staticData: data,
      environmentName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            link: {
              url: `/projects/${projectId}/environments/${environmentId}`,
            },
            list: [
              {
                label: 'All ' + label.environments,
                url: `/projects/${projectId}/environments`,
              },
              {
                label: 'Add ' + label.environment,
                url: `/projects/${projectId}/environments/add`,
              },
            ],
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
            label: 'Environment',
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
          remove: true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      environmentName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            link: {
              url: `/projects/${projectId}/environments/${environmentId}`,
            },
            list: [
              {
                label: 'All ' + label.environments,
                url: `/projects/${projectId}/environments`,
              },
              {
                label: 'Add ' + label.environment,
                url: `/projects/${projectId}/environments/add`,
              },
            ],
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
    generate: ({
      staticData: data,
      environmentName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            link: {
              url: `/projects/${projectId}/environments/${environmentId}`,
            },
            list: [
              {
                label: 'All ' + label.environments,
                url: `/projects/${projectId}/environments`,
              },
              {
                label: 'Add ' + label.environment,
                url: `/projects/${projectId}/environments/add`,
              },
            ],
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
    generate: ({
      staticData: data,
      environmentName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            link: {
              url: `/projects/${projectId}/environments/${environmentId}`,
            },
            list: [
              {
                label: 'All ' + label.environments,
                url: `/projects/${projectId}/environments`,
              },
              {
                label: 'Add ' + label.environment,
                url: `/projects/${projectId}/environments/add`,
              },
            ],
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
    regex: '/projects/[0-9]+/environments/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      environmentName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environmentName,
            link: {
              url: `/projects/${projectId}/environments/${environmentId}`,
            },
            list: [
              {
                label: 'All ' + label.environments,
                url: `/projects/${projectId}/environments`,
              },
              {
                label: 'Add ' + label.environment,
                url: `/projects/${projectId}/environments/add`,
              },
            ],
          },
          {
            label: 'Remove',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/teams/link[/]?$',
    generate: ({ staticData: data, navigate, projectId, environmentId }) => ({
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
            link: {
              url: `/projects/${projectId}/environments/${environmentId}#teams`,
            },
            list: [],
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
    generate: ({
      staticData: data,
      resourceName,
      navigate,
      projectId,
      environmentId,
    }) => ({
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
            link: {
              url: `/projects/${projectId}/environments/${environmentId}#teams`,
            },
            list: [
              {
                label: 'All ' + label.teams,
                url: `/projects/${projectId}/environments/${environmentId}#teams`,
                activeColor: getColor('purple.400'),
              },
              {
                label: 'Link ' + label.team,
                url: `/projects/${projectId}/environments/${environmentId}/teams/link`,
                activeColor: getColor('purple.400'),
              },
            ],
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

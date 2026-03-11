import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from './'
import getIconBadge from './utils/getIconBadge'

const icon = {
  name: resourceTypeToIcon['project'],
  bgColor: getColor(resourceTypeToColor['project']),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/projects[/]?$',
    generate: ({ staticData: data }) => ({
      regex: '/projects[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Projects',
            list: [],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'All projects',
            list: [],
          },
        ],
        submenu: {},
      },
    }),
  },
  {
    regex: '^/projects/add[/]?$',
    generate: ({ staticData: data, navigate }) => ({
      regex: '/projects/add[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Projects',
            list: [],
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'All projects',
            list: [],
            onClick: () => navigate({ to: '/projects' }),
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
    regex: '/projects/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, resourceName, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: resourceName,
            list: [
              {
                label: 'All projects',
                onClick: () => navigate({ to: '/projects' }),
              },
              {
                label: 'Add project',
                onClick: () => navigate({ to: '/projects/add' }),
              },
            ],
            onClick: () => navigate({ to: `/projects/${projectId}` }),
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
    regex: '/projects/[0-9]+[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Project',
            list: [],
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
    regex: '/projects/[0-9]+/remove[/]?$',
    generate: ({ staticData: data, projectName, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: projectName,
            list: [],
            onClick: () => navigate({ to: `/projects/${projectId}` }),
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
    regex: '^/@[a-zA-Z0-9-]+/projects[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: 'Projects',
            list: [],
            badge: getIconBadge('project'),
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'All projects',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/projects/add[/]?$',
    generate: ({ staticData: data, urlSlug, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: 'Projects',
            list: [],
            badge: getIconBadge('project'),
            onClick: () => navigate({ to: `/@${urlSlug}/projects` }),
          },
        ],
        subcrumbs: [
          {
            label: 'All projects',
            list: [],
            onClick: () => navigate({ to: `/@${urlSlug}/projects` }),
          },
          {
            label: 'Add project',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/projects/[0-9]+/teams/link[/]?$',
    generate: ({
      staticData: data,
      urlSlug,
      projectName,
      projectId,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: projectName || 'Project',
            list: [],
            badge: getIconBadge('project'),
            onClick: () => navigate({ to: `/projects/${projectId}` }),
          },
          {
            label: 'Teams',
            badge: getIconBadge('team'),
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All teams',
            list: [],
            onClick: () => navigate({ to: `/projects/${projectId}#teams` }),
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
    regex: '^/projects/[0-9]+/teams/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      projectName,
      projectId,
      resourceName: teamName,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: projectName || 'Project',
            list: [],
            badge: getIconBadge('project'),
            onClick: () => navigate({ to: `/projects/${projectId}` }),
          },
          {
            label: 'Teams',
            badge: getIconBadge('team'),
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: teamName || 'Team',
            list: [
              {
                label: 'All teams',
                onClick: () => navigate({ to: `/projects/${projectId}#teams` }),
              },
              {
                label: 'Link team',
                onClick: () =>
                  navigate({ to: `/projects/${projectId}/teams/link` }),
              },
            ],
            onClick: () => navigate({ to: `/projects/${projectId}#teams` }),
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

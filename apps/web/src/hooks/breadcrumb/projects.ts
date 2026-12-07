import type { BreadcrumbGenerator } from './'
import getIconBadge from './utils/getIconBadge'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, resourceName, projectId, project }) => {
      const orgProjectsPath = project?.organization?.url_slug
        ? `/@${project.organization.url_slug}/projects`
        : import.meta.env.VITE_DEVOPNESS_WEB_APP_HOMEPAGE
      const orgAddProjectPath = project?.organization?.url_slug
        ? `/@${project.organization.url_slug}/projects/add`
        : import.meta.env.VITE_DEVOPNESS_WEB_APP_HOMEPAGE

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.sharedBreadcrumbs,
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}`,
              },
              list: [
                {
                  label: 'All projects',
                  url: orgProjectsPath,
                },
                {
                  label: 'Add project',
                  url: orgAddProjectPath,
                },
              ],
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
        },
      }
    },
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
    generate: ({ staticData: data, projectName, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: projectName,
            link: {
              url: `/projects/${projectId}`,
            },
            list: [],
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
        submenu: {
          add: true,
        },
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/projects/add[/]?$',
    generate: ({ staticData: data, urlSlug, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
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
            link: {
              url: `/@${urlSlug}/projects`,
            },
            list: [],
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
    generate: ({ staticData: data, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
            link: {
              url: `/projects/${projectId}#teams`,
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
    regex: '^/projects/[0-9]+/teams/[0-9]+/unlink[/]?$',
    generate: ({ staticData: data, projectId, resourceName: teamName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
            link: {
              url: `/projects/${projectId}#teams`,
            },
            list: [
              {
                label: 'All teams',
                url: `/projects/${projectId}#teams`,
              },
              {
                label: 'Link team',
                url: `/projects/${projectId}/teams/link`,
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

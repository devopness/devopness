import type { BreadcrumbGenerator } from './'
import getIconBadge from './utils/getIconBadge'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName,
      navigate,
      projectId,
      project,
    }) => {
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
              list: [
                {
                  label: 'All projects',
                  onClick: () => navigate({ to: orgProjectsPath }),
                },
                {
                  label: 'Add project',
                  onClick: () => navigate({ to: orgAddProjectPath }),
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

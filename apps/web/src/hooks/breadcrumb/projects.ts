import { joinPaths } from 'src/utils/joinPaths'

import type { BreadcrumbGenerator } from './'
import { navigateTo } from './'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects[/]?$',
    generate: ({ staticData: data }) => ({
      regex: '/projects[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Projects',
            list: [],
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
    regex: '/projects/add[/]?$',
    generate: ({ staticData: data }) => ({
      regex: '/projects/add[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Projects',
            list: [],
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'All projects',
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/add',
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
    regex: '/projects/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, resourceName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: resourceName,
            list: [
              {
                label: 'All projects',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/edit',
                    '../',
                  ])
                ),
              },
              {
                label: 'Add project',
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/edit',
                    '../',
                    'add',
                  ])
                ),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/edit',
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
    regex: '/projects/[0-9]+[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'Project resources',
            list: [],
          },
        ],
        submenu: {
          edit: true,
          remove: false,
        },
      },
    }),
  },
] as const

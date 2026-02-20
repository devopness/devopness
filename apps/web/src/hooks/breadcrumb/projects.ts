import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from './'

const icon = {
  name: resourceTypeToIcon['project'],
  bgColor: getColor(resourceTypeToColor['project']),
}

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
    regex: '/projects/add[/]?$',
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

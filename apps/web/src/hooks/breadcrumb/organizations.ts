import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

import type { BreadcrumbGenerator } from '.'

const icon = {
  name: resourceTypeToIcon['project'],
  bgColor: getColor(resourceTypeToColor['project']),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/organizations[/]?$',
    generate: ({ staticData: data }) => ({
      regex: '^/organizations[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Organizations',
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
            label: 'All organizations',
            list: [],
          },
        ],
        submenu: {},
      },
    }),
  },
  {
    regex: '^/organizations/add[/]?$',
    generate: ({ staticData: data }) => ({
      regex: '^/organizations/add[/]?$',
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          {
            label: 'Organizations',
            list: [],
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'All organizations',
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '^/organizations/',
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
    regex: '^/organizations/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, resourceName, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: resourceName,
            list: [
              {
                label: 'All organizations',
                onClick: () => navigate({ to: '/organizations' }),
              },
              {
                label: 'Add project',
                onClick: () => navigate({ to: '/organizations/add' }),
              },
            ],
            link: {
              url: joinPaths([
                location.pathname as '^/organizations/:projectId/edit',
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
    regex: '^/organizations/[0-9]+[/]?$',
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

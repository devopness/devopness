import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const icon = {
  name: resourceTypeToIcon['organization'],
  bgColor: getColor(resourceTypeToColor['organization']),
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
    generate: ({ staticData: data, navigate }) => ({
      regex: '^/organizations/add[/]?$',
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
            onClick: () => {
              navigate({
                to: '/organizations',
              })
            },
          },
        ],
        subcrumbs: [
          {
            label: 'All organizations',
            list: [],
            onClick: () => {
              navigate({
                to: '/organizations',
              })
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
] as const

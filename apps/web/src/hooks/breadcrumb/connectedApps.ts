import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const connectedAppIcon = {
  name: resourceTypeToIcon['connected-app'],
  bgColor: getColor(resourceTypeToColor['connected-app']),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/connected-apps[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.connectedApps,
            badge: {
              icon: true,
              name: connectedAppIcon.name,
              backgroundColor: connectedAppIcon.bgColor,
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.connectedApps}`,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/connected-apps/[0-9a-fA-F-]+[/]?$',
    generate: ({ staticData: data, connectedApp, resourceName, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.connectedApps,
            navigationPath: '/profile/connected-apps',
            badge: {
              icon: true,
              name: connectedAppIcon.name,
              backgroundColor: connectedAppIcon.bgColor,
            },
            onClick: () => navigate({ to: '/profile/connected-apps' }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: connectedApp?.name ?? resourceName ?? label.connectedApp,
            list: [
              {
                label: `All ${label.connectedApps}`,
                url: '/profile/connected-apps',
              },
            ],
          },
        ],
        submenu: {
          revoke: true,
        },
      },
    }),
  },
  {
    regex: '/profile/connected-apps/[0-9a-fA-F-]+/revoke[/]?$',
    generate: ({ staticData: data, connectedApp, clientId, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.connectedApps,
            navigationPath: '/profile/connected-apps',
            badge: {
              icon: true,
              name: connectedAppIcon.name,
              backgroundColor: connectedAppIcon.bgColor,
            },
            onClick: () => navigate({ to: '/profile/connected-apps' }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: connectedApp?.name ?? label.connectedApp,
            link: {
              url: `/profile/connected-apps/${clientId ?? ''}`,
            },
            list: [
              {
                label: `All ${label.connectedApps}`,
                url: '/profile/connected-apps',
              },
            ],
          },
          {
            label: 'Revoke',
            list: [],
          },
        ],
      },
    }),
  },
]

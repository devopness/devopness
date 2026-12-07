import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/billing[/]?$',
    generate: ({ staticData, navigate }) => ({
      meta: {
        breadcrumbsStyle: staticData.breadcrumbsStyle,
        breadcrumbs: [
          ...staticData.sharedBreadcrumbs,
          {
            label: 'Billing',
            onClick: () => navigate({ to: staticData.navigateBasePath }),
            list: [],
            badge: {
              icon: true,
              name: 'group',
              backgroundColor: getColor('fuchsia.600'),
            },
          },
        ],
        subcrumbs: [
          {
            label: 'Billing and usage',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/billing/plans[/]?$',
    generate: ({ staticData, navigate }) => ({
      meta: {
        breadcrumbsStyle: staticData.breadcrumbsStyle,
        breadcrumbs: [
          ...staticData.sharedBreadcrumbs,
          {
            label: 'Billing',
            onClick: () => navigate({ to: staticData.navigateBasePath }),
            list: [],
            navigationPath: staticData.navigateBasePath,
            badge: {
              icon: true,
              name: 'group',
              backgroundColor: getColor('fuchsia.600'),
            },
          },
        ],
        subcrumbs: [
          {
            label: 'Plans',
            list: [],
          },
        ],
      },
    }),
  },
] as const

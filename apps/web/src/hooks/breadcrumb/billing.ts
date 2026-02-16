'use client'

import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

import type { BreadcrumbGenerator } from '.'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/billing[/]?$',
    generate: ({ staticData, navigate, userUrls }) => ({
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
            label: 'Subscription plan',
            list: [],
          },
        ],
        submenuButtons: [
          {
            label: 'manage your plan',
            buttonType: 'Default',
            typeAction: SubMenuButtonType.NavigationLink,
            url: isDefined(userUrls?.billing_management_url)
              ? userUrls?.billing_management_url
              : joinPaths([
                  location.pathname as '/profile/billing',
                  'plans',
                ]),
            isExternalUrl: isDefined(userUrls?.billing_management_url)
              ? true
              : false,
            target: '_self',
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
            label: 'Subscription plans',
            list: [],
          },
        ],
      },
    }),
  },
] as const

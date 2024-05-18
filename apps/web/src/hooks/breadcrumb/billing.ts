import type { BreadcrumbGenerator } from '.'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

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
            onClick: () => navigate(staticData.navigateBasePath),
            list: [],
            icon: {
              name: 'mdGroup',
              bgColor: getColor('tailwind.fuchsia.600'),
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
            buttonType: ButtonType.Primary,
            typeAction: SubMenuButtonType.Link,
            url: userUrls?.billing_management_url ?? '#',
            isExternalUrl: true,
            disabled: !isDefined(userUrls?.billing_management_url),
          },
        ],
      },
    }),
  },
] as const

import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import type { BreadcrumbGenerator } from '.'
import { breadcrumbFetchOptions, getStaticData } from '.'
import type { HistoryLocationProps } from '../useLocation'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { useUserUrls } from 'src/services/hooks/user/userUrls'
import { isDefined } from 'src/utils/type-guards'

const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/billing[/]?$',
    generate: ({ staticData, navigate, userUrls }) => ({
      meta: {
        breadcrumbsStyle: staticData.breadcrumbsStyle,
        breadcrumbs: [
          staticData.profileBreadcrumb,
          {
            label: 'Billing',
            onClick: () => navigate(staticData.navigateBasePath),
            list: [],
            icon: {
              name: 'mdGroup',
              bgColor: getColor('teams'),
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
            label: 'MANAGE YOUR PLAN',
            buttonType: ButtonType.Primary,
            typeAction: SubMenuButtonType.Link,
            onClick: () =>
              isDefined(userUrls) && navigate(userUrls.billing_management_url),
          },
        ],
      },
    }),
  },
] as const

export const useBillingBreadcrumb = (
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()
  const { data: userUrls } = useUserUrls(breadcrumbFetchOptions)

  useEffect(() => {
    const currentOptions = breadcrumb.find(({ regex: route }) =>
      location.pathname.match(route)
    )
    if (!isDefined(currentOptions)) return

    if (!profile) return
    const staticData = getStaticData({
      resourceType: 'billings',
      project: undefined,
      isProjectOwner: false,
    })

    setBreadcrumb({
      ...currentOptions.generate({
        staticData,
        userUrls,
        navigate,
        project: undefined,
        projectId: '',
        projectName: '',
        environment: undefined,
        environmentId: '',
        teamId: '',
        environmentName: '',
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    location,
    profile,
    userUrls,
  ])

  return {}
}

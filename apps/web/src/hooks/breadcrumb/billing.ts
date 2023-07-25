import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { BreadcrumbsStyleType, Route } from '.'
import { navigateTo } from '.'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { getColor } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'

const ROUTES = [
  '/profile/billing[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbsStyle: BreadcrumbsStyleType
  profileBreadcrumb: CrumbProps
}

interface BreadcrumbList {
  regex: string
  data(data: GetStaticData): Route
}

const getStaticData = (profile: SdkModels.User): GetStaticData => {
  const navigateBasePath = `/profile/billing/`
  const breadcrumbsStyle = {
    borderColor: getColor('teams'),
    backgroundColor: getColor('lightTeams'),
  }
  const profileBreadcrumb = {
    badge: {
      bgColor: '#4a526a',
      textColor: '#FFF',
    },
    label: profile ? profile.name : '',
    onClick: navigateTo('/projects'),
    list: [],
  }

  return {
    navigateBasePath,
    breadcrumbsStyle,
    profileBreadcrumb,
  }
}

const getBillingBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/profile/billing[/]?$',
      data: (data) => ({
        regex: '/profile/billing[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.profileBreadcrumb,
            {
              label: 'Billing',
              onClick: navigateTo(`${data.navigateBasePath}`),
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
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useBillingBreadcrumb = (
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (profile && isCurrentRoute) {
      const routeOptions = getBillingBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(profile)

      setBreadcrumb({
        ...currentOptions.data(genericData),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    location,
    profile,
  ])

  return {}
}

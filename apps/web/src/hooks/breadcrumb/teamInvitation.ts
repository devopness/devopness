import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { BreadcrumbsStyleType, Route } from '.'
import { navigateTo } from '.'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { getColor } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'

const ROUTES = [
  '/profile/teams/invitations[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbTeams: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
}

interface BreadcrumbList {
  regex: string
  data(data: GetStaticData): Route
}

const getStaticData = (profile: SdkModels.User): GetStaticData => {
  const navigateBasePath = `/projects/teams/invitations`
  const breadcrumbsStyle = {
    borderColor: getColor('gray35'),
    backgroundColor: getColor('white'),
  }
  const breadcrumbTeams: CrumbProps[] = [
    {
      badge: {
        bgColor: getColor('gray35'),
        textColor: getColor('white'),
      },
      label: profile?.name,
      onClick: navigateTo('/projects'),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbsStyle,
    breadcrumbTeams,
  }
}

const getTeamInvitationBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/profile/teams/invitations[/]?$',
      data: (data) => ({
        regex: '/profile/teams/invitations[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: 'Teams',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'Invitations',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useTeamInvitationBreadcrumb = (
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (profile && isCurrentRoute) {
      const routeOptions = getTeamInvitationBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(profile)

      setBreadcrumb({
        ...currentOptions.data(genericData),
        path: location.pathname,
      })
    }
  }, [
    location.pathname,
    profile,
  ])

  return {}
}

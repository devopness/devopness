import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import { breadcrumbFetchOptions, navigateTo } from './'
import { useUI } from 'src/app/redux/ui'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import { useSourceProviders } from 'src/redux/source-providers'
import type { ProvidersData } from 'src/redux/source-providers/reducer'
import useSourceProvider from 'src/services/hooks/sourceProvider'
import int from 'src/utils/int'

const ROUTES = [
  '/profile/source-providers[/]?$',
  '/profile/source-providers/add[/]?$',
  '/profile/source-providers/[0-9]+[/]?$',
  '/profile/source-providers/[0-9]+/remove[/]?$',
]

interface AddProviderList {
  label: string
  icon: { name: IconType }
  onClick: () => void
}

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbSourceProvider: CrumbProps
  addProviderList: AddProviderList[]
  breadcrumbsStyle: {
    borderColor: string
    backgroundColor: string
  }
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticDataType,
    sourceProvider: SdkModels.SourceProvider,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (
  profile: SdkModels.User | undefined,
  providers: ProvidersData
): GetStaticDataType => {
  const navigateBasePath = '/profile/source-providers'
  const profileBreadcrumb = {
    badge: {
      bgColor: '#4a526a',
      textColor: '#FFF',
    },
    label: profile?.name ?? 'Username',
    onClick: navigateTo('/projects/'),
    list: [],
  }
  const handleLinkProvider = (
    providerName: SdkModels.SocialAccountProvider
  ) => {
    if (providers.links) {
      const selectedLinkProvider = providers.links[providerName]
      window.location.replace(selectedLinkProvider)
    }
  }
  const breadcrumbsStyle = {
    borderColor: '#786efd',
    backgroundColor: '#f2f2fa',
  }
  const addProviderList: AddProviderList[] = [
    {
      label: 'Bitbucket',
      icon: { name: 'bitbucket' },
      onClick: () =>
        handleLinkProvider(SdkModels.SocialAccountProvider.Bitbucket),
    },
    {
      label: 'GitLab',
      icon: { name: 'gitlab' },
      onClick: () => handleLinkProvider(SdkModels.SocialAccountProvider.Gitlab),
    },
    {
      label: 'GitHub',
      icon: { name: 'github' },
      onClick: () => handleLinkProvider(SdkModels.SocialAccountProvider.Github),
    },
  ]

  return {
    navigateBasePath,
    breadcrumbsStyle,
    addProviderList,
    breadcrumbSourceProvider: profileBreadcrumb,
  }
}

const getSourceProviderBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/profile/source-providers[/]?$',
      data: (data) => ({
        regex: '/profile/source-providers[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbSourceProvider,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            { label: 'All source providers', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD SOURCE PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Dropdown,
              list: data.addProviderList,
            },
          ],
        },
      }),
    },
    {
      regex: '/profile/source-providers/add[/]?$',
      data: (data) => ({
        regex: '/profile/source-providers/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbSourceProvider,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All source providers',
              list: [],
              onClick: navigateTo('/profile/source-providers/'),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/profile/source-providers/[0-9]+[/]?$',
      data: (data, sourceProvider) => ({
        regex: '/profile/source-providers/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbSourceProvider,
            {
              label: 'Source Providers',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
          ],
          subcrumbs: sourceProvider
            ? [
                {
                  label: sourceProvider.provider_user_nickname,
                  list: [
                    {
                      label: 'All source providers',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                  ],
                },
              ]
            : [],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Remove',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${sourceProvider?.id}/remove/`
                  ),
                  color: Colors.failed,
                },
              ],
            },
          ],
          deleteDialog: {
            module: 'source-providers',
          },
        },
      }),
    },
    {
      regex: '/profile/source-providers/[0-9]+/remove[/]?$',
      data: (data, sourceProvider) => ({
        regex: '/profile/source-providers/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbSourceProvider,
            {
              label: 'Source Providers',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
          ],
          subcrumbs: sourceProvider
            ? [
                {
                  label: `${sourceProvider.provider_user_nickname}`,
                  list: [
                    {
                      label: 'All source providers',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                  ],
                  link: { url: data.navigateBasePath },
                },
                {
                  label: 'Remove',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
          deleteDialog: {
            module: 'source-providers',
          },
        },
      }),
    },
  ]
}

export const useSourceProviderBreadcrumb = (
  { sourceProviderId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()
  const { setDeleteDialog } = useUI()
  const { providers } = useSourceProviders()
  const { sourceProvider } = useSourceProvider(
    int(sourceProviderId),
    breadcrumbFetchOptions
  )
  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (isCurrentRoute) {
      const routeOptions = getSourceProviderBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(profile, providers)
      setBreadcrumb({
        ...currentOptions.data(genericData, sourceProvider, setDeleteDialog),
        path: location.pathname,
      })
    }
  }, [
    profile?.id,
    location,
    sourceProvider,
    sourceProviderId,
    providers,
  ])
  return {}
}

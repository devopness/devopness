import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { HistoryLocationProps } from '../useLocation'
import { breadcrumbFetchOptions, Route, navigateTo } from './'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useCredential from 'src/services/hooks/credential'
import int from 'src/utils/int'

const ROUTES = [
  '/profile/cloud-providers[/]?$',
  '/profile/cloud-providers/add[/]?$',
  '/profile/cloud-providers/[0-9]+[/]?$',
  '/profile/cloud-providers/[0-9]+/remove[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbCloudProvider: CrumbProps
  breadcrumbsStyle: {
    borderColor: string
    backgroundColor: string
  }
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticDataType,
    credential: SdkModels.Credential,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (profile: SdkModels.User): GetStaticDataType => {
  const navigateBasePath = '/profile/cloud-providers'
  const profileBreadcrumb = {
    badge: {
      bgColor: '#4a526a',
      textColor: '#FFF',
    },
    label: profile ? profile.name : '',
    onClick: navigateTo('/projects'),
    list: [],
  }

  const breadcrumbsStyle = {
    borderColor: '#786efd',
    backgroundColor: '#f2f2fa',
  }

  return {
    navigateBasePath,
    breadcrumbsStyle,
    breadcrumbCloudProvider: profileBreadcrumb,
  }
}

const getCloudProviderBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/profile/cloud-providers[/]?$',
      data: (data) => ({
        regex: '/profile/cloud-providers[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbCloudProvider,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [
                {
                  label: 'All cloud providers',
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add cloud provider',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD CLOUD PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/profile/cloud-providers/add[/]?$',
      data: (data) => ({
        regex: '/profile/cloud-providers/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbCloudProvider,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/profile/cloud-providers/[0-9]+[/]?$',
      data: (data, credential) => ({
        regex: '/profile/cloud-providers/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbCloudProvider,
            {
              label: 'Cloud Providers',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
          ],
          subcrumbs: credential
            ? [
                {
                  label: `${credential?.name}`,
                  list: [
                    {
                      label: 'All cloud providers',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cloud provider',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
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
                    `${data.navigateBasePath}/${credential?.id}/remove`
                  ),
                  color: Colors.failed,
                },
              ],
            },
          ],
          deleteDialog: {
            module: 'cloud-providers',
          },
        },
      }),
    },
    {
      regex: '/profile/cloud-providers/[0-9]+/remove[/]?$',
      data: (data, credential) => ({
        regex: '/profile/cloud-providers/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.breadcrumbCloudProvider,
            {
              label: 'Cloud Providers',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
          ],
          subcrumbs: credential
            ? [
                {
                  label: `${credential?.name}`,
                  list: [
                    {
                      label: 'All cloud providers',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cloud provider',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
          deleteDialog: {
            module: 'cloud-providers',
          },
        },
      }),
    },
  ]
}

export const useCloudProviderBreadcrumb = (
  { credentialId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()
  const { setDeleteDialog } = useUI()
  const { credential } = useCredential(
    int(credentialId),
    breadcrumbFetchOptions
  )
  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (isCurrentRoute) {
      const routeOptions = getCloudProviderBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(profile)
      setBreadcrumb({
        ...currentOptions.data(genericData, credential, setDeleteDialog),
        path: location.pathname,
      })
    }
  }, [profile?.id, location, credential, credentialId])
  return {}
}

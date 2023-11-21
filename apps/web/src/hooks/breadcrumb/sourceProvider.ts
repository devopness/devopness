import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { BreadcrumbGenerator } from './'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { isDefined } from 'src/utils/type-guards'

interface AddProviderList {
  label: string
  icon: { name: IconType }
  onClick: () => void
}

function generateAddProviderList(
  sourceProviderConnectUrls: Parameters<
    BreadcrumbGenerator['generate']
  >[0]['sourceProviderConnectUrls']
): AddProviderList[] {
  const handleLinkProvider = (
    providerName: Extract<
      `${SdkModels.SocialAccountProvider}`,
      'github' | 'bitbucket' | 'gitlab'
    >
  ) => {
    if (!isDefined(sourceProviderConnectUrls)) return

    const selectedLinkProvider = sourceProviderConnectUrls[providerName]
    window.location.replace(selectedLinkProvider)
  }

  return [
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
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/source-providers[/]?$',
    generate: ({ staticData: data, sourceProviderConnectUrls }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          { label: 'Source Providers', list: [], onClick: () => {} },
        ],
        subcrumbs: [
          { label: 'All source providers', list: [] },
        ],
        submenuButtons: [
          {
            label: 'ADD SOURCE PROVIDER',
            backgroundColor: getColor('tailwind.purple.500'),
            borderColor: getColor('tailwind.purple.500'),
            typeAction: SubMenuButtonType.Dropdown,
            list: generateAddProviderList(sourceProviderConnectUrls),
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/source-providers/add[/]?$',
    generate: ({ staticData: data, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          { label: 'Source Providers', list: [], onClick: () => {} },
        ],
        subcrumbs: [
          {
            label: 'All source providers',
            list: [],
            onClick: () => navigate('/profile/source-providers/'),
          },
          { label: 'Add', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/profile/source-providers/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      navigate,
      sourceProviderId,
      sourceProviderUserNickname,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Source Providers',
            list: [],
            onClick: () => navigate(data.navigateBasePath),
          },
        ],
        subcrumbs: [
          {
            label: sourceProviderUserNickname,
            list: [
              {
                label: 'All source providers',
                onClick: () => navigate(data.navigateBasePath),
              },
            ],
          },
        ],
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
                onClick: () =>
                  navigate(
                    path.join(data.navigateBasePath, sourceProviderId, 'remove')
                  ),
                color: Colors.failed,
              },
            ],
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/source-providers/[0-9]+/remove[/]?$',
    generate: ({ staticData: data, navigate, sourceProviderUserNickname }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Source Providers',
            list: [],
            onClick: () => navigate(data.navigateBasePath),
          },
        ],
        subcrumbs: [
          {
            label: sourceProviderUserNickname,
            list: [
              {
                label: 'All source providers',
                onClick: () => navigate(data.navigateBasePath),
              },
            ],
            link: { url: data.navigateBasePath },
          },
          {
            label: 'Remove',
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
] as const

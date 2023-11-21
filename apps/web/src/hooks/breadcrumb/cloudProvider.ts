import path from 'path'

import type { BreadcrumbGenerator } from './'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/cloud-providers[/]?$',
    generate: ({ staticData: data, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          { label: 'Cloud Providers', list: [], onClick: () => {} },
        ],
        subcrumbs: [
          {
            label: 'All cloud providers',
            list: [],
          },
        ],
        submenuButtons: [
          {
            label: 'ADD CLOUD PROVIDER',
            backgroundColor: getColor('tailwind.purple.500'),
            borderColor: getColor('tailwind.purple.500'),
            typeAction: SubMenuButtonType.Link,
            onClick: () => navigate(path.join(data.navigateBasePath, 'add')),
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/cloud-providers/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          { label: 'Cloud Providers', list: [], onClick: () => {} },
        ],
        subcrumbs: [
          {
            label: 'All cloud providers',
            list: [],
            link: { url: data.navigateBasePath },
          },
          { label: 'Add', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/profile/cloud-providers/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      navigate,
      credentialName,
      credentialId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Cloud Providers',
            list: [],
            onClick: () => navigate(data.navigateBasePath),
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: 'All cloud providers',
                onClick: () => navigate(data.navigateBasePath),
              },
              {
                label: 'Add cloud provider',
                onClick: () =>
                  navigate(path.join(data.navigateBasePath, 'add')),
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
                    path.join(data.navigateBasePath, credentialId, 'remove')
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
    regex: '/profile/cloud-providers/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      navigate,
      credentialName,
      credentialId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Cloud Providers',
            list: [],
            onClick: () => navigate(data.navigateBasePath),
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: 'All cloud providers',
                onClick: () => navigate(data.navigateBasePath),
              },
              {
                label: 'Add cloud provider',
                onClick: () =>
                  navigate(path.join(data.navigateBasePath, 'add')),
              },
            ],
            link: {
              url: path.join(data.navigateBasePath, credentialId),
            },
          },
          { label: 'Remove', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
] as const

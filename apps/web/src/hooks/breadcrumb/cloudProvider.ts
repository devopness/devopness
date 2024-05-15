import path from 'path'

import type { BreadcrumbGenerator } from './'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/cloud-providers[/]?$',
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
          },
        ],
        submenu: { add: true },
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
      },
    }),
  },
  {
    regex: '/profile/cloud-providers/[0-9]+[/]?$',
    generate: ({ staticData: data, navigate, credentialName }) => ({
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
        submenu: {
          edit: false,
          remove: true,
        },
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
      },
    }),
  },
] as const

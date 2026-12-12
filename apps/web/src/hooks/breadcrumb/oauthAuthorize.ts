import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const authorizeBadge = {
  icon: true as const,
  name: 'key' as const,
  backgroundColor: getColor('purple.100'),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/oauth/authorize[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Authorize',
            badge: authorizeBadge,
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'OAuth Authorize',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/oauth/authorize/completed[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Authorize',
            badge: authorizeBadge,
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'OAuth authorization complete',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/oauth/authorize/canceled[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Authorize',
            badge: authorizeBadge,
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'OAuth authorization canceled',
            list: [],
          },
        ],
      },
    }),
  },
]

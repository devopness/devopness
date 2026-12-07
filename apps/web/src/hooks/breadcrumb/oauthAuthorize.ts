import type { BreadcrumbGenerator } from '.'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/oauth/authorize[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Authorize',
            list: [],
            onClick: () => {},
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
]

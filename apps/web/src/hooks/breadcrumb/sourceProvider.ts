import type { BreadcrumbGenerator } from './'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/source-providers/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Source Providers',
            list: [],
            onClick: () => {},
          },
        ],
        subcrumbs: [
          {
            label: 'Source Providers',
            list: [],
          },
          {
            label: 'Add',
            list: [],
          },
        ],
      },
    }),
  },
] as const

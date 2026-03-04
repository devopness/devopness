import type { BreadcrumbGenerator } from '.'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/@[a-zA-Z0-9-]+[/]?$',
    generate: ({ staticData: data }) => {
      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.organizationBreadcrumb,
          ],
          subcrumbs: [
            {
              label: 'Dashboard',
              list: [],
            },
          ],
        },
      }
    },
  },
] as const

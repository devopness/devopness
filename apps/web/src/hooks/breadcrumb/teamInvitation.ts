import type { BreadcrumbGenerator } from '.'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/teams/invitations[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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

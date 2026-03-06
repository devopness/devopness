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
              label: 'Organization',
              list: [],
            },
          ],
          submenu: {
            edit: true,
          },
        },
      }
    },
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: organizationName,
      urlSlug: organizationUrlSlug,
      navigate,
    }) => {
      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.organizationBreadcrumb,
          ],
          subcrumbs: [
            {
              label: organizationName,
              list: [
                {
                  label: 'All organizations',
                  onClick: () => navigate({ to: '/organizations' }),
                },
                {
                  label: 'Add organization',
                  onClick: () => navigate({ to: '/organizations/add' }),
                },
              ],
              onClick: () =>
                navigate({
                  to: '/@{$urlSlug}',
                  params: { urlSlug: organizationUrlSlug as string },
                }),
            },
            {
              label: 'Edit organization',
              list: [],
            },
          ],
        },
      }
    },
  },
] as const

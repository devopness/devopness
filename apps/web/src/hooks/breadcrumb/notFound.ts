import type { BreadcrumbGenerator } from './'
import { getColor } from 'src/helpers/theme'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/404[/]?$',
    generate: () => ({
      meta: {
        breadcrumbs: [],
        subcrumbs: [
          {
            label: 'Page not found',
            list: [],
          },
        ],
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.blue.150'),
          backgroundColor: getColor('tailwind.white'),
        },
      },
    }),
  },
]

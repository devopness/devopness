import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const authorizeBadge = {
  icon: true as const,
  name: 'key' as const,
  backgroundColor: getColor('purple.100'),
}

type GenerateBreadcrumbProps = Parameters<BreadcrumbGenerator['generate']>[0]

function generateAuthorizationBreadcrumb(
  { staticData: data }: GenerateBreadcrumbProps,
  subcrumbLabel: string
) {
  return {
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
          label: subcrumbLabel,
          list: [],
        },
      ],
    },
  }
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/oauth/authorize[/]?$',
    generate: (props) =>
      generateAuthorizationBreadcrumb(props, 'OAuth Authorize'),
  },
  {
    regex: '/oauth/authorize/completed[/]?$',
    generate: (props) =>
      generateAuthorizationBreadcrumb(props, 'Authorization complete'),
  },
  {
    regex: '/oauth/authorize/canceled[/]?$',
    generate: (props) =>
      generateAuthorizationBreadcrumb(props, 'Authorization canceled'),
  },
]

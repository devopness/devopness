import { getColor } from '@devopness/ui-react'

import type { BreadcrumbGenerator } from '.'
import {
  resourceTypePluralToHumanReadablePlural as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/profile/teams/invitations[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.teams,
            badge: {
              icon: true,
              name: resourceTypeToIcon.team,
              backgroundColor: getColor(resourceTypeToColor.team),
            },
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
      },
    }),
  },
]

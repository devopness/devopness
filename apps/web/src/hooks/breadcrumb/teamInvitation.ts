import { getColor } from '@devopness/ui-react'
import {
  resourceTypePluralToHumanReadablePlural as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'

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
  {
    regex: '/team-invitations/[0-9a-fA-F-]+/accept[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Invitation',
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
            label: 'Accept',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/team-invitations/[0-9a-fA-F-]+/reject[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Invitation',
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
            label: 'Reject',
            list: [],
          },
        ],
      },
    }),
  },
]

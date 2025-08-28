import { SdkModels } from '@devopness/sdk-js'

import type { BreadcrumbGenerator } from '.'
import { navigateTo } from '.'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

const icon = {
  name: resourceTypeToIcon['api-token'],
  bgColor: getColor(resourceTypeToColor['api-token']),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/api-tokens[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.apiTokens,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            list: [],
          },
        ],
        submenu: {
          add: true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/api-tokens/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.apiTokens,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/add',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/add',
                '../',
              ]),
            },
          },
          {
            label: 'Add',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/api-tokens/[0-9a-fA-F-]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: tokenName,
      projectToken,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.apiTokens,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/:tokenId',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: projectToken?.name ?? tokenName,
            list: [
              {
                label: `All ${label.apiTokens}`,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/api-tokens/:tokenId',
                    '../',
                  ])
                ),
              },
              {
                label: `Add ${label.apiToken}`,
                onClick: navigateTo(
                  joinPaths([
                    location.pathname as '/projects/:projectId/api-tokens/:tokenId',
                    '../',
                    'add',
                  ])
                ),
              },
            ],
          },
        ],
        submenu: {
          revoke:
            projectToken?.status === SdkModels.ApiTokenStatus.Expired ||
            projectToken?.status === SdkModels.ApiTokenStatus.Revoked
              ? false
              : true,
        },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/api-tokens/[0-9a-fA-F-]+/rotate[/]?$',
    generate: ({ staticData: data, resourceName: tokenName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.apiTokens,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/:tokenId/rotate',
                '../..',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: tokenName,
            list: [],
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/:tokenId/rotate',
                '../',
              ])
            ),
          },
          {
            label: 'Rotate',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/api-tokens/[0-9a-fA-F-]+/revoke[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.apiTokens,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/:tokenId/revoke',
                '../..',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/api-tokens/:tokenId/revoke',
                '../..',
              ]),
            },
          },
          {
            label: 'Revoke',
            list: [],
          },
        ],
      },
    }),
  },
]

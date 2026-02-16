import { SdkModels } from '@devopness/sdk-js'
import { SubMenuButtonType } from 'src/components/SubMenu'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

import type { BreadcrumbGenerator } from '.'

const icon = {
  name: resourceTypeToIcon['api-token'],
  bgColor: getColor(resourceTypeToColor['api-token']),
}

const personalAccessTokenIcon = {
  name: resourceTypeToIcon['personal-access-token'],
  bgColor: getColor(resourceTypeToColor['personal-access-token']),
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
    generate: ({ staticData: data, navigate }) => ({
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
            onClick: () =>
              navigate({
                href: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:projectId/api-tokens/add',
                  '../',
                ]),
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            list: [],
            link: {
              url: joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/api-tokens/add',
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
      navigate,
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
            onClick: () =>
              navigate({
                href: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:projectId/api-tokens/:tokenId',
                  '../',
                ]),
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: projectToken?.name ?? tokenName,
            list: [
              {
                label: `All ${label.apiTokens}`,
                onClick: () =>
                  navigate({
                    href: joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:projectId/api-tokens/:tokenId',
                      '../',
                    ]),
                  }),
              },
              {
                label: `Add ${label.apiToken}`,
                onClick: () =>
                  navigate({
                    href: joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:projectId/api-tokens/:tokenId',
                      '../',
                      'add',
                    ]),
                  }),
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
    generate: ({ staticData: data, resourceName: tokenName, navigate }) => ({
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
            onClick: () =>
              navigate({
                href: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:projectId/api-tokens/:tokenId/rotate',
                  '../..',
                ]),
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: tokenName,
            list: [],
            onClick: () =>
              navigate({
                href: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:projectId/api-tokens/:tokenId/rotate',
                  '../',
                ]),
              }),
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
    generate: ({ staticData: data, navigate }) => ({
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
            onClick: () =>
              navigate({
                href: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:projectId/api-tokens/:tokenId/revoke',
                  '../..',
                ]),
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            list: [],
            link: {
              url: joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/api-tokens/:tokenId/revoke',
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

  // Profile tokens

  {
    regex: '/profile/personal-access-tokens[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.personalAccessTokens,
            badge: {
              icon: true,
              name: personalAccessTokenIcon.name,
              backgroundColor: personalAccessTokenIcon.bgColor,
            },
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.personalAccessTokens}`,
            list: [],
          },
        ],
        submenuButtons: [
          {
            label: 'add personal access token',
            buttonType: 'Default',
            typeAction: SubMenuButtonType.NavigationLink,
            url: '/profile/personal-access-tokens/add',
            isExternalUrl: false,
            target: '_self',
          },
        ],
      },
    }),
  },
  {
    regex: '/profile/personal-access-tokens/add[/]?$',
    generate: ({ staticData: data, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.personalAccessTokens,
            badge: {
              icon: true,
              name: personalAccessTokenIcon.name,
              backgroundColor: personalAccessTokenIcon.bgColor,
            },
            onClick: () => navigate({ to: '/profile/personal-access-tokens' }),
            list: [],
            navigationPath: '/profile/personal-access-tokens',
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.personalAccessTokens}`,
            list: [],
            link: {
              url: '/profile/personal-access-tokens',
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
    regex: '/profile/personal-access-tokens/[0-9a-fA-F-]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: tokenName,
      userToken,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.personalAccessTokens,
            navigationPath: '/profile/personal-access-tokens',
            badge: {
              icon: true,
              name: personalAccessTokenIcon.name,
              backgroundColor: personalAccessTokenIcon.bgColor,
            },
            onClick: () => navigate({ to: '/profile/personal-access-tokens' }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: userToken?.name ?? tokenName,
            list: [
              {
                label: `All ${label.personalAccessTokens}`,
                url: '/profile/personal-access-tokens',
                onClick: () =>
                  navigate({ to: '/profile/personal-access-tokens' }),
              },
              {
                label: `Add ${label.personalAccessToken}`,
                url: '/profile/personal-access-tokens/add',
                onClick: () =>
                  navigate({ to: '/profile/personal-access-tokens/add' }),
              },
            ],
          },
        ],
        submenu: {
          revoke:
            userToken?.status === SdkModels.ApiTokenStatus.Revoked ||
            userToken?.status === SdkModels.ApiTokenStatus.Expired
              ? false
              : true,
        },
      },
    }),
  },
  {
    regex: '/profile/personal-access-tokens/[0-9a-fA-F-]+/revoke[/]?$',
    generate: ({ staticData: data, navigate }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.personalAccessTokens,
            navigationPath: '/profile/personal-access-tokens',
            badge: {
              icon: true,
              name: personalAccessTokenIcon.name,
              backgroundColor: personalAccessTokenIcon.bgColor,
            },
            onClick: () => navigate({ to: '/profile/personal-access-tokens' }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.personalAccessTokens}`,
            list: [],
            link: {
              url: '/profile/personal-access-tokens',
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

import { SdkModels } from '@devopness/sdk-js'
import { SubMenuButtonType } from 'src/components/SubMenu'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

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
    generate: ({ staticData: data, navigate, projectId }) => ({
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
              navigate({ to: `/projects/${projectId}/api-tokens` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            link: {
              url: `/projects/${projectId}/api-tokens`,
            },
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
  {
    regex: '/projects/[0-9]+/api-tokens/[0-9a-fA-F-]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: tokenName,
      projectToken,
      navigate,
      projectId,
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
              navigate({ to: `/projects/${projectId}/api-tokens` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: projectToken?.name ?? tokenName,
            list: [
              {
                label: `All ${label.apiTokens}`,
                url: `/projects/${projectId}/api-tokens`,
              },
              {
                label: `Add ${label.apiToken}`,
                url: `/projects/${projectId}/api-tokens/add`,
              },
            ],
          },
        ],
        submenu: {
          // Expired tokens can still be rotated to renew their expiry; the API only rejects revoked tokens.
          rotate:
            projectToken?.status === SdkModels.ApiTokenStatus.Revoked
              ? false
              : true,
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
    generate: ({
      staticData: data,
      resourceName: tokenName,
      navigate,
      projectId,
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
            onClick: () =>
              navigate({ to: `/projects/${projectId}/api-tokens` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: projectToken?.name ?? tokenName,
            link: {
              url: projectToken
                ? `/projects/${projectId}/api-tokens/${projectToken?.id}`
                : ``,
            },
            list: [],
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
    generate: ({ staticData: data, navigate, projectId }) => ({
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
              navigate({ to: `/projects/${projectId}/api-tokens` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.apiTokens}`,
            link: {
              url: `/projects/${projectId}/api-tokens`,
            },
            list: [],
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
            link: {
              url: '/profile/personal-access-tokens',
            },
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
              },
              {
                label: `Add ${label.personalAccessToken}`,
                url: '/profile/personal-access-tokens/add',
              },
            ],
          },
        ],
        submenu: {
          // Expired tokens can still be rotated to renew their expiry; the API only rejects revoked tokens.
          rotate:
            userToken?.status === SdkModels.ApiTokenStatus.Revoked
              ? false
              : true,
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
    regex: '/profile/personal-access-tokens/[0-9a-fA-F-]+/rotate[/]?$',
    generate: ({
      staticData: data,
      resourceName: tokenName,
      navigate,
      userToken,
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
            link: {
              url: userToken
                ? `/profile/personal-access-tokens/${userToken.id}`
                : ``,
            },
            list: [],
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
            link: {
              url: '/profile/personal-access-tokens',
            },
            list: [],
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

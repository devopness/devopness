import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const icon = {
  name: resourceTypeToIcon.credential,
  bgColor: getColor(resourceTypeToColor.credential),
}

/**
 * Extract credential ID from current URL pathname
 */
function getCredentialIdFromUrl(): string {
  return location.pathname.match(/\/credentials\/(\d+)/)?.[1] ?? ''
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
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
            label: `All ${label.credentials}`,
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
    regex: '^/@[a-zA-Z0-9-]+/credentials/add[/]?$',
    generate: ({ staticData: data, navigate, urlSlug }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.credentials}`,
            list: [],
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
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
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
      resourceId: credentialId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: `All ${label.credentials}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              },
              {
                label: `Add ${label.credential}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials/add` }),
              },
            ],
            onClick: () =>
              navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
          },
          {
            label: 'Edit',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
      resourceId: credentialId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: `All ${label.credentials}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              },
              {
                label: `Add ${label.credential}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials/add` }),
              },
            ],
            onClick: () =>
              navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
          },
          {
            label: 'Remove',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/actions[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
      resourceId: credentialId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: `All ${label.credentials}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              },
              {
                label: `Add ${label.credential}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials/add` }),
              },
            ],
            onClick: () =>
              navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
          },
          {
            label: 'Actions',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/[a-z-]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
      resourceId: credentialId,
      resourceOperation,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: `All ${label.credentials}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              },
              {
                label: `Add ${label.credential}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials/add` }),
              },
            ],
            onClick: () =>
              navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
          },
          {
            label: resourceOperation,
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      resourceId: credentialId,
      urlSlug,
      navigate,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.credentials,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: credentialName,
            list: [
              {
                label: `All ${label.credentials}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              },
              {
                label: `Add ${label.credential}`,
                onClick: () => navigate({ to: `/@${urlSlug}/credentials/add` }),
              },
            ],
          },
        ],
        submenu: {
          actions: true,
          edit: true,
          remove: true,
        },
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/environments/link[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
    }) => {
      const credentialId = getCredentialIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.organizationBreadcrumb,
            {
              label: label.credentials,
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: credentialName,
              list: [
                {
                  label: `All ${label.credentials}`,
                  onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
                },
                {
                  label: `Add ${label.credential}`,
                  onClick: () =>
                    navigate({ to: `/@${urlSlug}/credentials/add` }),
                },
              ],
              onClick: () =>
                navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
            },
            {
              label: 'Link Environment',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex:
      '^/@[a-zA-Z0-9-]+/credentials/[0-9]+/environments/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      resourceName: credentialName,
      navigate,
      urlSlug,
    }) => {
      const credentialId = getCredentialIdFromUrl()

      return {
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.organizationBreadcrumb,
            {
              label: label.credentials,
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: credentialName,
              list: [
                {
                  label: `All ${label.credentials}`,
                  onClick: () => navigate({ to: `/@${urlSlug}/credentials` }),
                },
                {
                  label: `Add ${label.credential}`,
                  onClick: () =>
                    navigate({ to: `/@${urlSlug}/credentials/add` }),
                },
              ],
              onClick: () =>
                navigate({ to: `/@${urlSlug}/credentials/${credentialId}` }),
            },
            {
              label: 'Unlink Environment',
              list: [],
            },
          ],
        },
      }
    },
  },
  {
    regex: '^/projects/[0-9]+/environments/[0-9]+/credentials/link[/]?$',
    generate: ({ staticData: data, navigate, projectId, environmentId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Credentials',
            badge: {
              icon: true,
              name: resourceTypeToIcon['credential'],
              backgroundColor: getColor(resourceTypeToColor['credential']),
            },
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/environments/${environmentId}#credentials`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'Link',
            list: [],
          },
        ],
      },
    }),
  },
  {
    regex:
      '^/projects/[0-9]+/environments/[0-9]+/credentials/[0-9]+/unlink[/]?$',
    generate: ({
      staticData: data,
      resourceName,
      navigate,
      projectId,
      environmentId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Credentials',
            badge: {
              icon: true,
              name: resourceTypeToIcon['credential'],
              backgroundColor: getColor(resourceTypeToColor['credential']),
            },
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/environments/${environmentId}#credentials`,
              }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: resourceName,
            list: [
              {
                label: 'All Credentials',
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}#credentials`,
                  }),
                activeColor: getColor('purple.400'),
              },
              {
                label: 'Link Credential',
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/credentials/link`,
                  }),
                activeColor: getColor('purple.400'),
              },
            ],
            onClick: () =>
              navigate({
                to: `/projects/${projectId}/environments/${environmentId}#credentials`,
              }),
          },
          {
            label: 'Unlink',
            list: [],
          },
        ],
      },
    }),
  },
] as const

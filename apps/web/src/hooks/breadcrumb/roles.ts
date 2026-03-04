import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'

const icon = {
  name: resourceTypeToIcon.role,
  bgColor: getColor(resourceTypeToColor.role),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '^/@[a-zA-Z0-9-]+/roles[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.roles,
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
            label: `All ${label.roles}`,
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
    regex: '^/@[a-zA-Z0-9-]+/roles/add[/]?$',
    generate: ({ staticData: data, navigate, urlSlug }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.roles}`,
            list: [],
            onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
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
    regex: '^/@[a-zA-Z0-9-]+/roles/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      isRolePredefined,
      resourceName: roleName,
      navigate,
      urlSlug,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: true
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles/add` }),
                  },
                ]
              : [],
          },
        ],
        submenu: {
          edit: isRolePredefined,
          remove: isRolePredefined,
        },
      },
    }),
  },
  {
    regex: '^/@[a-zA-Z0-9-]+/roles/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: roleName,
      navigate,
      urlSlug,
      resourceId: roleId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: true
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles/add` }),
                  },
                ]
              : [],
            onClick: () => navigate({ to: `/@${urlSlug}/roles/${roleId}` }),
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
    regex: '^/@[a-zA-Z0-9-]+/roles/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: roleName,
      navigate,
      urlSlug,
      resourceId: roleId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.organizationBreadcrumb,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: true
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () => navigate({ to: `/@${urlSlug}/roles/add` }),
                  },
                ]
              : [],
            onClick: () => navigate({ to: `/@${urlSlug}/roles/${roleId}` }),
          },
          {
            label: 'Remove',
            list: [],
          },
        ],
      },
    }),
  },
] as const

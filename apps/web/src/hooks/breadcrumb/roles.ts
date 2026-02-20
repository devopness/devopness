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
    regex: '/projects/[0-9]+/roles[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
    regex: '/projects/[0-9]+/roles/add[/]?$',
    generate: ({ staticData: data, navigate, projectId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.roles}`,
            list: [],
            onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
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
    regex: '/projects/[0-9]+/roles/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      isRolePredefined,
      resourceName: roleName,
      navigate,
      projectId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: data.isProjectOwner
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles/add` }),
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
    regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
    generate: ({
      staticData: data,
      resourceName: roleName,
      navigate,
      projectId,
      resourceId: roleId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: data.isProjectOwner
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles/add` }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({ to: `/projects/${projectId}/roles/${roleId}` }),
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
    regex: '/projects/[0-9]+/roles/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      resourceName: roleName,
      navigate,
      projectId,
      resourceId: roleId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: label.roles,
            badge: {
              icon: true,
              name: icon.name,
              backgroundColor: icon.bgColor,
            },
            onClick: () => navigate({ to: `/projects/${projectId}/roles` }),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: roleName,
            list: data.isProjectOwner
              ? [
                  {
                    label: `All ${label.roles}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles` }),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: () =>
                      navigate({ to: `/projects/${projectId}/roles/add` }),
                  },
                ]
              : [],
            onClick: () =>
              navigate({ to: `/projects/${projectId}/roles/${roleId}` }),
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

import {
  resourceTypeHumanReadable as label,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

import type { BreadcrumbGenerator } from '.'
import { navigateTo } from '.'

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
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/add',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: `All ${label.roles}`,
            list: [],
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/add',
                '../',
              ])
            ),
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
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/:roleId',
                '../',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId',
                        '../',
                      ])
                    ),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId',
                        '../',
                        'add',
                      ])
                    ),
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
    generate: ({ staticData: data, resourceName: roleName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/:roleId/edit',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId/edit',
                        '../..',
                      ])
                    ),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId/edit',
                        '../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/:roleId/edit',
                '../',
              ])
            ),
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
    generate: ({ staticData: data, resourceName: roleName }) => ({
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
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/:roleId/remove',
                '../..',
              ])
            ),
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
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId/remove',
                        '../..',
                      ])
                    ),
                  },
                  {
                    label: `Add ${label.role}`,
                    onClick: navigateTo(
                      joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:projectId/roles/:roleId/remove',
                        '../..',
                        'add',
                      ])
                    ),
                  },
                ]
              : [],
            onClick: navigateTo(
              joinPaths([
                (data.pathname ??
                  location.pathname) as '/projects/:projectId/roles/:roleId/remove',
                '../',
              ])
            ),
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

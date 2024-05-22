import type { BreadcrumbGenerator } from '.'
import { navigateTo } from '.'
import { getColor } from 'src/helpers/theme'
import { joinPaths } from 'src/utils/joinPaths'

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/roles[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.450'),
          backgroundColor: getColor('lightRoles'),
        },
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Roles',
            icon: {
              name: 'filledCheck',
              bgColor: getColor('tailwind.cyan.450'),
            },
            onClick: navigateTo(''),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All roles',
            list: [],
          },
        ],
        submenu: { add: true },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/roles/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.450'),
          backgroundColor: getColor('lightRoles'),
        },
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Roles',
            icon: {
              name: 'filledCheck',
              bgColor: getColor('tailwind.cyan.450'),
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/roles/add',
                '../',
              ])
            ),
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All roles',
            list: [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/roles/add',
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
    regex: '/projects/[0-9]+/roles/[0-9]+[/]?$',
    generate: ({
      staticData: data,
      isRolePredefined,
      resourceName: roleName,
    }) => ({
      meta: {
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.450'),
          backgroundColor: getColor('lightRoles'),
        },
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Roles',
            icon: {
              name: 'filledCheck',
              bgColor: getColor('tailwind.cyan.450'),
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/roles/:roleId',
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
                    label: 'All roles',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId',
                      '../',
                    ]),
                  },
                  {
                    label: 'Add role',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId',
                      '../',
                      'add',
                    ]),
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
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.450'),
          backgroundColor: getColor('lightRoles'),
        },
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Roles',
            icon: {
              name: 'filledCheck',
              bgColor: getColor('tailwind.cyan.450'),
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/roles/:roleId/edit',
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
                    label: 'All roles',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId/edit',
                      '../..',
                    ]),
                  },
                  {
                    label: 'Add role',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId/edit',
                      '../..',
                      'add',
                    ]),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/roles/:roleId/edit',
                '../',
              ]),
            },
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
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.450'),
          backgroundColor: getColor('lightRoles'),
        },
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Roles',
            icon: {
              name: 'filledCheck',
              bgColor: getColor('tailwind.cyan.450'),
            },
            onClick: navigateTo(
              joinPaths([
                location.pathname as '/projects/:projectId/roles/:roleId/remove',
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
                    label: 'All roles',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId/remove',
                      '../..',
                    ]),
                  },
                  {
                    label: 'Add role',
                    url: joinPaths([
                      location.pathname as '/projects/:projectId/roles/:roleId/remove',
                      '../..',
                      'add',
                    ]),
                  },
                ]
              : [],
            link: {
              url: joinPaths([
                location.pathname as '/projects/:projectId/roles/:roleId/remove',
                '../',
              ]),
            },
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

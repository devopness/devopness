import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { BreadcrumbsStyleType, Route } from '.'
import { breadcrumbFetchOptions, getProfileBreadcrumb, navigateTo } from '.'
import useIsProjectOwner from '../useIsProjectOwner'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import type { DropdownOption } from 'src/components/Dropdown'
import { Colors } from 'src/components/Dropdown'
import type { SubMenuButtonProps } from 'src/components/SubMenu'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'
import useRole from 'src/services/hooks/role'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/roles[/]?$',
  '/projects/[0-9]+/roles/add[/]?$',
  '/projects/[0-9]+/roles/[0-9]+[/]?$',
  '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/roles/[0-9]+/remove[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbRoles: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticData
  role: SdkModels.Role | undefined
  roleId: string
  roleName: string
}

interface BreadcrumbList {
  regex: string
  data(props: DataProps): Route
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  isProjectOwner: boolean
  projectId: string
}

const getStaticData = ({
  project,
  isProjectOwner,
  projectId,
}: GetStaticDataProps): GetStaticData => {
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const navigateBasePath = path.join('/', 'projects', projectId, 'roles')
  const breadcrumbsStyle = {
    borderColor: '#dfe6ff',
    backgroundColor: '#FFFFFF',
  }
  const ownerActions = [
    {
      label: 'All roles',
      onClick: navigateTo(navigateBasePath),
      active: true,
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add role',
      onClick: navigateTo(path.join(navigateBasePath, 'add')),
    },
  ]

  const submenuButtons = {
    label: 'ADD ROLE',
    backgroundColor: getColor('tailwind.cyan.450'),
    borderColor: getColor('tailwind.cyan.450'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(path.join(navigateBasePath, 'add')),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage roles',
  }
  const breadcrumbRoles: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(Number(projectId)),
      },
      label: project?.name ?? 'Project',
      onClick: isProjectOwner
        ? navigateTo(path.join('/', 'projects', projectId))
        : navigateTo(navigateBasePath),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbRoles,
    breadcrumbsStyle,
    isProjectOwner,
    ownerActions,
    submenuButtons,
  }
}

const getRolesBreadcrumb = (): BreadcrumbList[] => {
  function createRoleDropdownOption({
    isProjectOwner,
    role,
    options,
  }: {
    isProjectOwner: boolean
    role: SdkModels.Role | undefined
    options: Omit<DropdownOption, 'tooltip' | 'disabled'>
  }) {
    const isRolePredefined = !!role && role.is_predefined

    const dropdownOption: DropdownOption = {
      ...options,
      disabled: isRolePredefined || !isProjectOwner,
    }

    if (!isProjectOwner) {
      dropdownOption.onClick = undefined
      dropdownOption.tooltip = 'Only the owner of the project can manage.'
    }

    if (isRolePredefined) {
      dropdownOption.onClick = undefined
      dropdownOption.tooltip = 'Predefined roles cannot be edited'
    }

    return dropdownOption
  }

  return [
    {
      regex: '/projects/[0-9]+/roles[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/roles[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('tailwind.cyan.450'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('tailwind.cyan.450'),
              },
              onClick: navigateTo(data.navigateBasePath),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All roles',
              list: [],
            },
          ],
          submenuButtons: [
            data.submenuButtons,
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/roles/add[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('tailwind.cyan.450'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('tailwind.cyan.450'),
              },
              onClick: navigateTo(data.navigateBasePath),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All roles',
              list: [],
              link: { url: data.navigateBasePath },
            },
            {
              label: 'Add',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/[0-9]+[/]?$',
      data: ({ data, role, roleName, roleId }) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('tailwind.cyan.450'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('tailwind.cyan.450'),
              },
              onClick: navigateTo(data.navigateBasePath),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: roleName,
              list: data.isProjectOwner
                ? data.ownerActions.map((action) => ({
                    ...action,
                    activeColor: '',
                  }))
                : [],
            },
          ],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                createRoleDropdownOption({
                  isProjectOwner: data.isProjectOwner,
                  role,
                  options: {
                    label: 'Edit',
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, roleId, 'edit')
                    ),
                  },
                }),
                createRoleDropdownOption({
                  isProjectOwner: data.isProjectOwner,
                  role,
                  options: {
                    label: 'Remove',
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, roleId, 'remove')
                    ),
                    color: Colors.failed,
                  },
                }),
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
      data: ({ data, roleName, roleId }) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('tailwind.cyan.450'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('tailwind.cyan.450'),
              },
              onClick: navigateTo(data.navigateBasePath),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: roleName,
              list: data.isProjectOwner
                ? data.ownerActions.map((action) => ({
                    ...action,
                    activeColor: '',
                  }))
                : [],
              link: { url: path.join(data.navigateBasePath, roleId) },
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/[0-9]+/remove[/]?$',
      data: ({ data, roleName, roleId }) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('tailwind.cyan.450'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('tailwind.cyan.450'),
              },
              onClick: navigateTo(data.navigateBasePath),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: roleName,
              list: data.isProjectOwner
                ? data.ownerActions.map((action) => ({
                    ...action,
                    activeColor: '',
                  }))
                : [],
              link: { url: path.join(data.navigateBasePath, roleId) },
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useRoleBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const roleId = urlParams.roleId || urlParams.collectionId

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: role } = useRole(int(roleId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: isProjectOwner } = useIsProjectOwner()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getRolesBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project,
      projectId: projectId ? String(projectId) : '',
      isProjectOwner,
    })

    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        role,
        roleId: roleId ? String(roleId) : '',
        roleName: role?.name ?? 'Role',
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    projectId,
    location,
    role,
    roleId,
  ])

  return {}
}

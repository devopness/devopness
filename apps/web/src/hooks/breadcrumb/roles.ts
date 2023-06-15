import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import {
  breadcrumbFetchOptions,
  BreadcrumbsStyleType,
  getProfileBreadcrumb,
  navigateTo,
  Route,
} from '.'
import { HistoryLocationProps } from '../useLocation'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors, DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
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
  isProjectOwner: boolean
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
  roleName: string | undefined
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    params: Params,
    projectId: string | undefined,
    project: SdkModels.Project
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number | undefined,
  role: SdkModels.Role | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)
  const roleName = role?.name

  const navigateBasePath = `/projects/${project.id}/roles`
  const breadcrumbsStyle = {
    borderColor: '#dfe6ff',
    backgroundColor: '#FFFFFF',
  }
  const ownerActions = [
    {
      label: 'All roles',
      onClick: navigateTo(`${navigateBasePath}/`),
      active: true,
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add role',
      onClick: navigateTo(`${navigateBasePath}/add/`),
    },
  ]

  const submenuButtons = {
    label: 'ADD ROLE',
    backgroundColor: getColor('roles'),
    borderColor: getColor('roles'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(`${navigateBasePath}/add/`),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage roles',
  }
  const breadcrumbRoles: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`${navigateBasePath}/`),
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
    roleName,
  }
}

const getRolesBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/roles[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/roles[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('roles'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('roles'),
              },
              onClick: navigateTo(`${data.navigateBasePath}/`),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All roles',
              list: [],
            },
          ],
          submenuButtons: [data.submenuButtons],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/add[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/roles/add[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('roles'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('roles'),
              },
              onClick: navigateTo(`${data.navigateBasePath}/`),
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
      data: (data, params) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('roles'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('roles'),
              },
              onClick: navigateTo(`${data.navigateBasePath}/`),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: data?.roleName ? data.roleName : 'Role',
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
                {
                  label: 'Edit',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        `${data.navigateBasePath}/${params.roleId}/edit/`
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage.',
                  disabled: !data.isProjectOwner,
                },
                {
                  label: 'Remove',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        `${data.navigateBasePath}/${params.roleId}/remove/`
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage.',
                  disabled: !data.isProjectOwner,
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
      data: (data, params) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('roles'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('roles'),
              },
              onClick: navigateTo(`${data.navigateBasePath}/`),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: data?.roleName ? data.roleName : 'Role',
              list: data.isProjectOwner
                ? data.ownerActions.map((action) => ({
                    ...action,
                    activeColor: '',
                  }))
                : [],
              link: { url: `${data.navigateBasePath}/${params.roleId}` },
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
      data: (data, params) => ({
        regex: '/projects/[0-9]+/roles/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: getColor('roles'),
            backgroundColor: getColor('lightRoles'),
          },
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              icon: {
                name: 'filledCheck',
                bgColor: getColor('roles'),
              },
              onClick: navigateTo(`${data.navigateBasePath}/`),
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: data?.roleName ? data.roleName : 'Role',
              list: data.isProjectOwner
                ? data.ownerActions.map((action) => ({
                    ...action,
                    activeColor: '',
                  }))
                : [],
              link: { url: `${data.navigateBasePath}/${params.roleId}` },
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
  { projectId, roleId, collectionId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: role } = useRole(
    int(roleId || collectionId),
    breadcrumbFetchOptions
  )

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getRolesBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project, profile?.id, role)

      setBreadcrumb({
        ...currentOptions.data(genericData, { roleId }, projectId, project),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, profile?.id, projectId, location, role])

  return {}
}

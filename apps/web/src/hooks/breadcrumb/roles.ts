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
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'

const ROUTES = [
  '/projects/[0-9]+/roles[/]?$',
  '/projects/[0-9]+/roles/add[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbRoles: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    projectId: string | undefined,
    project: SdkModels.Project,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number
): GetStaticData => {
  const isProjectOwner = project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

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
  }
}

const getRolesBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/roles[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/roles[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All roles',
              list: data.isProjectOwner ? data.ownerActions : [],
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
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbRoles,
            {
              label: 'Roles',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All roles',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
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
  ]
}

export const useRoleBreadcrumb = (
  { projectId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { setDeleteDialog } = useUI()
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getRolesBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project.data, profile.id)

      setBreadcrumb({
        ...currentOptions.data(
          genericData,
          projectId,
          project,
          setDeleteDialog
        ),
        path: location.pathname,
      })
    }
  }, [project, profile?.id, projectId, location])

  return {}
}

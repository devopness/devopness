import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  navigateTo,
  BreadcrumbsStyleType,
  getProfileBreadcrumb,
} from './'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'

const ROUTES = [
  '/projects[/]?$',
  '/projects/add[/]?$',
  '/projects/[0-9]+/edit[/]?$',
  '/projects/[0-9]+[/]?$',
]

interface GetStaticDataType {
  breadcrumbsStyle: BreadcrumbsStyleType
  profileBreadcrumb?: CrumbProps
  navigateBasePath: string
  isProjectOwner: boolean
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticDataType,
    project?: SdkModels.Project,
    setDeleteDialog?: (open: boolean) => void
  ): Route
}

const getStaticData = (
  project?: SdkModels.Project,
  profileId?: number
): GetStaticDataType => {
  const breadcrumbsStyle = {
    borderColor: '#dfe6ff',
    backgroundColor: '#FFF',
  }
  const navigateBasePath = '/projects'
  const isProjectOwner = false

  if (project && profileId) {
    const isProjectOwner = project.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    return {
      navigateBasePath,
      breadcrumbsStyle,
      isProjectOwner,
      profileBreadcrumb,
    }
  }

  return {
    navigateBasePath,
    breadcrumbsStyle,
    isProjectOwner,
  }
}

const getProjectBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects[/]?$',
      data: (data) => ({
        regex: '/projects[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Projects',
              list: [],
              onClick: () => {},
            },
          ],
          subcrumbs: [
            {
              label: 'All projects',
              list: [
                {
                  label: 'All projects',
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add project',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD PROJECT',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/add[/]?$',
      data: (data) => ({
        regex: '/projects/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Projects',
              list: [],
              onClick: () => {},
            },
          ],
          subcrumbs: [
            {
              label: 'All projects',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/edit[/]?$',
      data: (data, project) => ({
        regex: '/projects/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs:
            project && data.profileBreadcrumb
              ? [
                  data.profileBreadcrumb,
                  {
                    label: 'Projects',
                    list: [],
                    onClick: () => {},
                  },
                ]
              : [
                  {
                    label: 'Projects',
                    list: [],
                    onClick: () => {},
                  },
                ],
          subcrumbs: project
            ? [
                {
                  label: project.name,
                  list: [
                    {
                      label: 'All projects',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add project',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${project.id}/environments/`
                  ),
                },
                { label: 'Edit', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+[/]?$',
      data: (data, project) => ({
        regex: '/projects/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs:
            project && data.profileBreadcrumb
              ? [
                  data.profileBreadcrumb,
                  {
                    badge: {
                      bgColor: getMiniCardBackground(project.id ?? 0),
                    },
                    label: project.name ?? '',
                    onClick: () => {},
                    list: [],
                  },
                ]
              : [],
          subcrumbs: project ? [{ label: 'Project resources', list: [] }] : [],
          submenuButtons: project
            ? [
                {
                  label: 'Roles',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${project.id}/roles/`
                  ),
                },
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
                            `${data.navigateBasePath}/${project.id}/edit/`
                          )
                        : undefined,
                      tooltip: data.isProjectOwner
                        ? undefined
                        : 'Only the owner of the project can manage',
                      disabled: !data.isProjectOwner,
                    },
                  ],
                },
              ]
            : [],
        },
      }),
    },
  ]
}

export const useProjectsBreadcrumb = (
  { projectId }: Params,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { profile } = useProfile(breadcrumbFetchOptions)

  const { setBreadcrumb } = useBreadcrumb()
  const { setDeleteDialog } = useUI()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (isCurrentRoute) {
      const routeOptions = getProjectBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project?.data, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(genericData, project?.data, setDeleteDialog),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.data, projectId, location])
  return {}
}

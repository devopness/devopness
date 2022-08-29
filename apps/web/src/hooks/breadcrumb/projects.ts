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
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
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
  navigateBasePath: string
  breadcrumbProjects: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticDataType,
    projectId: string | undefined,
    project: SdkModels.Project,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (): GetStaticDataType => {
  const breadcrumbsStyle = {
    borderColor: '#dfe6ff',
    backgroundColor: '#FFF',
  }
  const navigateBasePath = '/projects'

  const breadcrumbProjects: CrumbProps[] = [
    {
      label: 'Projects',
      list: [],
      onClick: () => {},
    },
  ]

  return { navigateBasePath, breadcrumbProjects, breadcrumbsStyle }
}

const getProjectBreadcrumb = (
  project: SdkModels.Project,
  profileId: number
): BreadcrumbList[] => {
  const isProjectOwner = project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  return [
    {
      regex: '/projects[/]?$',
      data: (data) => ({
        regex: '/projects[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbProjects,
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
          breadcrumbs: data.breadcrumbProjects,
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
      data: (data, projectId, project) => ({
        regex: '/projects/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbProjects,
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
                    `${data.navigateBasePath}/${projectId}/environments/`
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
      data: (data, projectId, project) => ({
        regex: '/projects/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            {
              badge: {
                bgColor: getMiniCardBackground(project.id),
              },
              label: project.name,
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: project ? [{ label: 'Project resources', list: [] }] : [],
          submenuButtons: [
            {
              color: getColor('gray30'),
              icon: 'edit',
              label: 'EDIT',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${projectId}/edit/`
              ),
            },
            {
              label: 'Roles',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${projectId}/roles/`
              ),
            },
          ],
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

    if (project && profile && isCurrentRoute) {
      const routeOptions = getProjectBreadcrumb(project.data, profile.id)

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData()
      setBreadcrumb({
        ...currentOptions.data(
          genericData,
          projectId,
          project?.data,
          setDeleteDialog
        ),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.data, projectId, location])
  return {}
}

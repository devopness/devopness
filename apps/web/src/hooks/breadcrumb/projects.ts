import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  navigateTo,
  BreadcrumbsStyleType,
} from './'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'

const ROUTES = [
  '/projects[/]?$',
  '/projects/add[/]?$',
  '/projects/[0-9]+/edit[/]?$',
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

const getProjectBreadcrumb = (): BreadcrumbList[] => {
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
  ]
}

export const useProjectsBreadcrumb = (
  { projectId }: Params,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)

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
  }, [project?.data, projectId, location])
  return {}
}

import { useEffect } from 'react'
import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import { EnvironmentRelation, Project } from '@devopness/sdk-js/dist/api/generated/models'

import useProfile from 'src/services/hooks/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useLocation from 'src/hooks/useLocation'
import useEnvironments from 'src/services/hooks/environments'
import useProjects from 'src/services/hooks/projects'

import { CrumbProps } from 'src/components/BreadCrumbs'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { breadcrumbFetchOptions, Route, getProfileBreadcrumb, navigateTo } from './'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { Params } from 'src/redux/routes/reducer'

export const getEnvironemntBreadcrumb = (
  openedEnvironment: ApiResponse<EnvironmentRelation[]>,
  openedProject: ApiResponse<Project> | undefined,
  profileId?: number
): Route[] => {
  let optionsEnvironments: Route[] = []
  if (openedProject?.data) {
    const project: SdkModels.Project = openedProject?.data
    const navigateBasePath = `/projects/${project.id}/environments`
    const breadcrumbsStyle = {
      borderColor: '#FF8700',
      backgroundColor: '#FFF6F0',
    }
    const isProjectOwner = project.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    const breadcrumbEnvironments: CrumbProps[] = [
      profileBreadcrumb,
      {
        badge: {
          bgColor: getMiniCardBackground(project.id),
        },
        label: `${project.name}`,
        onClick: navigateTo(`${navigateBasePath}/`),
        list: [],
      },
      {
        label: 'Environments',
        onClick: () => { },
        list: [],
        icon: {
          name: 'cubes',
          bgColor: getColor('environment'),
        },
      },
    ]

    const buttonAddEnvironment = {
      label: 'ADD ENVIRONMENT',
      backgroundColor: getColor('environment'),
      borderColor: getColor('environment'),
      typeAction: SubMenuButtonType.Link,
      onClick: navigateTo(`${navigateBasePath}/add/`),
      disabled: !isProjectOwner,
      title: isProjectOwner
        ? ''
        : 'Only the owner of the project can manage environments',
    }

    const ownerActions = [
      {
        label: 'All environments',
        onClick: navigateTo(`${navigateBasePath}/`),
        active: true,
        activeColor: getColor('navigationActivePage'),
      },
      {
        label: 'Add environment',
        onClick: navigateTo(`${navigateBasePath}/add/`),
      },
    ]

    optionsEnvironments = [
      {
        regex: '/projects/[0-9]+/environments[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: isProjectOwner ? ownerActions : [],
            },
          ],
          submenuButtons: buttonAddEnvironment ? [buttonAddEnvironment] : [],
        },
      },
      {
        regex: '/projects/[0-9]+/environments/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: [],
              onClick: navigateTo(`${navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]
  }
  return optionsEnvironments
}

export const useEnvironmentBreadcrumb = ({ projectId }: Params) => {
  const { location } = useLocation()
  const currentRegex = '/projects/[0-9]+/environments[/]?$'
  const isCurrentRoute = location.pathname.match(currentRegex)
  const environmentOptions = isCurrentRoute ? {} : breadcrumbFetchOptions

  const { project } = useProjects(projectId, breadcrumbFetchOptions)
  const { data } = useEnvironments(projectId, environmentOptions)
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (project) {
      const routeOptions = getEnvironemntBreadcrumb(data, project, profile?.id)
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [data, project, profile?.id, projectId, location])
  return null
}

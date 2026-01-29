import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { BreadCrumbOption } from 'src/components/BreadCrumbs'
import type { RouteParams as Params } from 'src/constants/routes'
import { useBreadcrumb } from 'src/context/breadcrumb.context'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import {
  breadcrumbFetchOptions,
  getCrumbConfigurationOption,
  getProfileBreadcrumb,
  navigateTo,
  navigationModuleOptions,
} from './'

const getDeploymentBreadcrumb = (
  project: SdkModels.Project,
  environment: SdkModels.Environment | undefined,
  profile: SdkModels.UserMe | undefined,
  application?: SdkModels.Application
) => {
  const isProjectOwner = project?.created_by_user?.id === profile?.id

  if (!application || !project?.id || !environment?.id) return []

  const profileBreadcrumb = getProfileBreadcrumb({
    project,
    isProjectOwner,
  })
  const navigateBasePath =
    `/projects/${project.id}/environments/${environment.id}/applications` as const

  const breadcrumbApplications: BreadCrumbOption[] = [
    profileBreadcrumb,
    {
      badge: {
        backgroundColor: getMiniCardBackground(project.id),
      },
      label: `${project.name}`,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`/projects/${project.id}/environments/`),
      list: [],
    },
    {
      label: `${environment.name}`,
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
      ),
      list: [],
      badge: {
        icon: true,
        name: 'cubes',
        backgroundColor: getColor('orange.600'),
      },
    },
    {
      label: 'Applications',
      badge: {
        icon: true,
        name: 'devices',
        backgroundColor: getColor('purple.800'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(String(project.id), String(environment.id)),
    },
  ]
  const { breadcrumbsStyle } = getCrumbConfigurationOption('applications')

  return [
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments[/]?$',
      meta: {
        breadcrumbsStyle: breadcrumbsStyle,
        breadcrumbs: breadcrumbApplications,
        subcrumbs: [
          {
            label: `${application.name}`,
            list: [
              {
                label: 'All applications',
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              {
                label: 'Add application',
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
            onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
          },
          {
            label: 'Deployments',
            list: [],
          },
        ],
        submenu: {
          deploy: true,
        },
      },
    },
  ]
}

export const useDeploymentBreadcrumb = ({
  applicationId,
  environmentId,
  projectId,
  pathname,
}: Params & { pathname?: string }) => {
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { data: application } = useApplication(int(applicationId))
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (project) {
      const routeOptions = getDeploymentBreadcrumb(
        project,
        environment,
        profile,
        application
      )

      const currentPathname = pathname ?? location.pathname

      const currentOptions = routeOptions.find(({ regex }) =>
        currentPathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({
          ...currentOptions,
          path: currentPathname,
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile,
    environment,
    application,
    pathname,
  ])
  return null
}

export default useDeploymentBreadcrumb

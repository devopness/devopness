import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import type { ResourceType } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const getDropdownModuleOption = (resourceType: ResourceType) => {
  const { label, icon, badge, breadcrumbsStyle } =
    getCrumbConfigurationOption(resourceType)
  return { label, icon, badge, breadcrumbsStyle }
}

const getDeploymentBreadcrumb = (
  project: SdkModels.Project,
  environment: SdkModels.Environment | undefined,
  profile: SdkModels.User | undefined,
  application?: SdkModels.Application
) => {
  const isProjectOwner = project?.created_by_user?.id === profile?.id

  if (!application || !project?.id || !environment?.id) return []

  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })
  const navigateBasePath =
    `/projects/${project.id}/environments/${environment.id}/applications` as const
  const applicationDetailsPath = joinPaths([
    navigateBasePath,
    String(application.id) as ':applicationId',
  ])

  const applicationActionOptions = [
    {
      label: 'Configuration files',
      onClick: navigateTo(
        joinPaths([
          applicationDetailsPath,
          '#files',
        ])
      ),
    },
    {
      label: 'Variables',
      onClick: navigateTo(
        joinPaths([
          applicationDetailsPath,
          '#variables',
        ])
      ),
    },
    {
      label: 'Deploy',
      onClick: navigateTo(path.join(applicationDetailsPath, 'run-pipeline')),
    },
    {
      label: 'Deployments',
      onClick: navigateTo(path.join(applicationDetailsPath, 'deployments')),
      active: window.location.pathname.includes('deployments'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Pipelines',
      onClick: navigateTo(
        joinPaths([
          applicationDetailsPath,
          '#pipelines',
        ])
      ),
    },
    {
      label: 'SSL Certificates',
      onClick: navigateTo(path.join(applicationDetailsPath, 'ssl')),
    },
  ]
  const breadcrumbApplications: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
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
      icon: {
        name: 'cubes',
        bgColor: getColor('tailwind.orange.600'),
      },
    },
    {
      label: 'Applications',
      icon: {
        name: 'devices',
        bgColor: getColor('tailwind.purple.500'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(String(project.id), String(environment.id)),
    },
  ]
  return [
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments[/]?$',
      meta: {
        breadcrumbsStyle: getDropdownModuleOption(
          SdkModels.ResourceType.Application
        ).breadcrumbsStyle,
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
          { label: 'Deployments', list: applicationActionOptions },
        ],
        submenu: { deploy: true },
      },
    },
  ]
}

export const useDeploymentBreadcrumb = ({
  applicationId,
  environmentId,
  projectId,
}: Params) => {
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

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile,
    environment,
    application,
    location.pathname,
  ])
  return null
}

export default useDeploymentBreadcrumb

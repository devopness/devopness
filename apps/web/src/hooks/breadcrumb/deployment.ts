import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import type { DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const getDropdownModuleOption = (resourceType: SdkModels.ResourceType) => {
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

  const navigationModuleOptions = (
    projectId: number,
    environmentId?: number
  ): DropdownOption[] => {
    let moduleOptions: DropdownOption[] = []

    if (environmentId) {
      const navigateBasePathEnvironment = `/projects/${projectId}/environments/${environmentId}`

      moduleOptions = [
        ...moduleOptions,
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Application),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/applications/`),
          active: window.location.pathname.includes('applications/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Server),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/servers/`),
          active: window.location.pathname.includes('servers/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.NetworkRule),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/network-rules/`),
          active: window.location.pathname.includes('network-rules/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Cronjob),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/cronjobs/`),
          active: window.location.pathname.includes('cronjobs/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.SshKey),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/ssh-keys/`),
          active: window.location.pathname.includes('ssh-keys/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Daemon),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/daemons/`),
          active: window.location.pathname.includes('daemons/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Service),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/services/`),
          active: window.location.pathname.includes('services/'),
          activeColor: getColor('navigationActiveSection'),
        },
      ]
    }

    return moduleOptions
  }
  if (!application || !project?.id || !environment?.id) return []

  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/applications`

  const applicationActionOptions = [
    {
      label: 'Configuration files',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'files')
      ),
    },
    {
      label: 'Variables',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'variables')
      ),
    },
    {
      label: 'Deploy',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'run-pipeline')
      ),
    },
    {
      label: 'Deployments',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'deployments')
      ),
      active: window.location.pathname.includes('deployments'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Pipelines',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'pipelines')
      ),
    },
    {
      label: 'SSL Certificates',
      onClick: navigateTo(
        path.join(navigateBasePath, String(application.id), 'ssl')
      ),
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
      list: navigationModuleOptions(project.id, environment.id),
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
        submenuButtons: [
          {
            typeAction: SubMenuButtonType.Link,
            buttonType: ButtonType.OutlinedSecondary,
            label: 'DEPLOY',
            onClick: navigateTo(
              path.join(
                navigateBasePath,
                String(application.id),
                'run-pipeline'
              )
            ),
          },
        ],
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
